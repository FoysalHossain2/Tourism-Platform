import { ClientSession } from "mongoose";
import { Errors } from "../utils/errors";
import { logger } from "../utils/logger";
import { getPaymentProvider } from "./payment";
import { Booking } from "../models/booking.model";
import { Payment, Refund } from "../models/payment.model";

export async function refundableAmount(paymentId: string, session?: ClientSession): Promise<number> {
  const payment = await Payment.findById(paymentId).session(session ?? null);
  if (!payment) throw Errors.notFound("Payment not found");
  const used = await Refund.aggregate([
    { $match: { payment: payment._id, status: { $in: ["pending", "processing", "processed"] } } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]).session(session ?? null);
  return Math.max(0, payment.amount - (used[0]?.total ?? 0));
}

/** Creates a refund record (does not call the provider). Caller decides when to process it. */
export async function createRefund(
  input: { paymentId: string; amount: number; reason: string; requestedBy?: string },
  session?: ClientSession,
) {
  const payment = await Payment.findById(input.paymentId).session(session ?? null);
  if (!payment || !["paid", "partially_refunded"].includes(payment.status)) throw Errors.conflict("Only paid payments can be refunded", "NOT_REFUNDABLE");
  const available = await refundableAmount(input.paymentId, session);
  if (input.amount < 1 || input.amount > available) throw Errors.unprocessable(`Refund amount must be between 1 and ${available}`, "INVALID_REFUND_AMOUNT");
  const [refund] = await Refund.create(
    [{ payment: payment._id, booking: payment.booking, agency: payment.agency, amount: input.amount, currency: payment.currency, reason: input.reason, requestedBy: input.requestedBy }],
    { session },
  );
  return refund;
}

/** Calls the payment provider. Safe to call repeatedly: only pending/failed refunds are picked up, once at a time. */
export async function processRefund(refundId: string) {
  const refund = await Refund.findOneAndUpdate({ _id: refundId, status: { $in: ["pending", "failed"] } }, { $set: { status: "processing" } }, { new: true });
  if (!refund) return null;
  const payment = await Payment.findById(refund.payment);
  try {
    if (!payment?.providerTransactionId) throw new Error("Payment has no provider transaction id");
    const result = await getPaymentProvider().refund({
      providerTransactionId: payment.providerTransactionId,
      amount: refund.amount,
      currency: refund.currency,
      refundId: refund.id,
      reason: refund.reason,
    });
    refund.status = "processed";
    refund.providerRefundId = result.providerRefundId;
    refund.processedAt = new Date();
    refund.failureReason = undefined;
    await refund.save();
    await syncRefundState(payment);
  } catch (err) {
    logger.error({ err, refundId }, "Refund failed; needs retry or manual reconciliation");
    refund.status = "failed";
    refund.failureReason = err instanceof Error ? err.message : "Unknown error";
    await refund.save();
  }
  return refund;
}

async function syncRefundState(payment: { _id: unknown; amount: number; booking: unknown }) {
  const done = await Refund.aggregate([{ $match: { payment: payment._id, status: "processed" } }, { $group: { _id: null, total: { $sum: "$amount" } } }]);
  const total = done[0]?.total ?? 0;
  const status = total >= payment.amount ? "refunded" : "partially_refunded";
  await Payment.updateOne({ _id: payment._id }, { $set: { status } });
  await Booking.updateOne({ _id: payment.booking }, { $set: { paymentStatus: status } });
}
