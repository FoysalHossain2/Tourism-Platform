import { isValidObjectId } from "mongoose";
import { Errors, AppError } from "../utils/errors";
import { logger } from "../utils/logger";
import { isDuplicateKey, withTransaction } from "../utils/mongo";
import { getPaymentProvider } from "./payment";
import { notify, notifyAgencyOwner } from "./notification.service";
import { sendEmail } from "./email.service";
import { Booking } from "../models/booking.model";
import { releasePendingBooking } from "./bookings.service";
import { Payment, PaymentEvent } from "../models/payment.model";
import { createRefund, processRefund } from "./refund.service";

/** Starts (or returns the existing) hosted checkout for a pending booking. */
export async function startCheckout(touristId: string, bookingId: string) {
  const booking = await Booking.findOne({ _id: bookingId, tourist: touristId });
  if (!booking) throw Errors.notFound("Booking not found");
  if (booking.status !== "pending_payment") throw Errors.conflict(`A ${booking.status} booking cannot be paid`, "INVALID_STATUS");
  if (booking.expiresAt && booking.expiresAt <= new Date()) throw Errors.conflict("This booking has expired", "BOOKING_EXPIRED");

  const open = await Payment.findOne({ booking: booking._id, status: "pending" });
  if (open?.checkoutUrl) return open; // idempotent: same attempt, same checkout

  const provider = getPaymentProvider();
  let payment;
  try {
    payment = await Payment.create({
      booking: booking._id, tourist: touristId, agency: booking.agency,
      provider: provider.name, amount: booking.priceSnapshot!.total!, currency: booking.priceSnapshot!.currency!,
    });
  } catch (e) {
    if (isDuplicateKey(e)) { // lost a race with a parallel request: reuse the winner
      const winner = await Payment.findOne({ booking: booking._id, status: "pending" });
      if (winner) return winner;
    }
    throw e;
  }
  try {
    const session = await provider.createCheckout({
      paymentId: payment.id, bookingReference: booking.bookingReference,
      amount: payment.amount, currency: payment.currency, customerEmail: booking.contact?.email ?? undefined,
    });
    payment.providerSessionId = session.sessionId;
    payment.checkoutUrl = session.checkoutUrl;
    await payment.save();
    return payment;
  } catch (err) {
    logger.error({ err }, "Provider checkout failed");
    payment.status = "failed";
    payment.failureReason = "Could not create checkout session";
    await payment.save();
    throw Errors.badGateway("Payment provider is unavailable, please try again");
  }
}

type Outcome =
  | { kind: "confirmed"; bookingId: string }
  | { kind: "refund_required"; refundId: string }
  | { kind: "failed"; bookingId?: string }
  | { kind: "noop" };

/** Verified provider webhook. Idempotent per eventId; never trusts the browser redirect. */
export async function handleWebhook(providerName: string, raw: Buffer, signature: string | undefined) {
  const provider = getPaymentProvider();
  if (provider.name !== providerName) throw Errors.notFound("Unknown payment provider");
  if (!provider.verifyWebhook(raw, signature)) throw Errors.unauthorized("Invalid webhook signature");

  let event;
  try { event = provider.parseWebhook(raw); } catch { throw Errors.badRequest("Malformed webhook payload", undefined, "INVALID_WEBHOOK"); }
  if (!isValidObjectId(event.paymentId)) throw Errors.badRequest("Unknown payment", undefined, "INVALID_WEBHOOK");

  const payment = await Payment.findById(event.paymentId);
  if (!payment) throw Errors.notFound("Payment not found");
  if (event.amount !== payment.amount || event.currency !== payment.currency) {
    logger.error({ paymentId: payment.id, event }, "Webhook amount/currency mismatch");
    throw new AppError(400, "WEBHOOK_MISMATCH", "Amount or currency does not match the payment");
  }

  let outcome: Outcome;
  try {
    outcome = await withTransaction(async (session): Promise<Outcome> => {
      // Recording the event first makes a duplicate delivery fail on the unique index and roll back
      await PaymentEvent.create([{ eventId: event.eventId, provider: provider.name, type: event.type, payment: payment._id }], { session });

      if (event.type === "payment.succeeded") {
        const paid = await Payment.findOneAndUpdate(
          { _id: payment._id, status: { $in: ["pending", "cancelled", "failed"] } },
          { $set: { status: "paid", paidAt: new Date(), providerTransactionId: event.providerTransactionId, paymentMethod: event.paymentMethod } },
          { new: true, session },
        );
        if (!paid) return { kind: "noop" };
        const booking = await Booking.findOneAndUpdate(
          { _id: payment.booking, status: "pending_payment" },
          { $set: { status: "confirmed", paymentStatus: "paid", confirmedAt: new Date() } },
          { new: true, session },
        );
        if (booking) return { kind: "confirmed", bookingId: booking.id };
        // Money arrived for a booking that is no longer active (expired/cancelled): refund it in full
        await Booking.updateOne({ _id: payment.booking }, { $set: { paymentStatus: "paid" } }, { session });
        const refund = await createRefund({ paymentId: payment.id, amount: paid.amount, reason: "Payment received for an inactive booking" }, session);
        return { kind: "refund_required", refundId: refund.id };
      }

      const failed = await Payment.findOneAndUpdate({ _id: payment._id, status: "pending" }, { $set: { status: "failed", failureReason: event.failureReason ?? "Payment failed" } }, { new: true, session });
      if (!failed) return { kind: "noop" };
      const released = await releasePendingBooking(session, payment.booking.toString(), "cancelled", "Payment failed");
      return { kind: "failed", bookingId: released?.id };
    });
  } catch (e) {
    if (isDuplicateKey(e)) return { processed: false, duplicate: true };
    throw e;
  }

  // Side effects after commit (best effort; failures never undo the payment state)
  if (outcome.kind === "confirmed") {
    const booking = await Booking.findById(outcome.bookingId);
    if (booking) {
      await notify(booking.tourist, "booking.confirmed", "Booking confirmed", `Booking ${booking.bookingReference} is confirmed. Have a great trip!`, { bookingId: booking.id });
      await notifyAgencyOwner(booking.agency, "booking.new", "New confirmed booking", `Booking ${booking.bookingReference} was paid.`, { bookingId: booking.id });
      if (booking.contact?.email) await sendEmail({ to: booking.contact.email, subject: `Booking ${booking.bookingReference} confirmed`, text: `Your booking for ${booking.priceSnapshot?.packageTitle} is confirmed.` });
    }
  } else if (outcome.kind === "refund_required") {
    await processRefund(outcome.refundId).catch((err) => logger.error({ err }, "auto refund failed"));
  } else if (outcome.kind === "failed" && outcome.bookingId) {
    const booking = await Booking.findById(outcome.bookingId);
    if (booking) await notify(booking.tourist, "payment.failed", "Payment failed", `Payment for booking ${booking.bookingReference} failed and the booking was cancelled.`, { bookingId: booking.id });
  }
  return { processed: outcome.kind !== "noop", outcome: outcome.kind };
}
