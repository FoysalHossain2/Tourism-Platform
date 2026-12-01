import type { ClientSession } from "mongoose";
import { z } from "zod";
import { env } from "../config/env";
import { Errors } from "../utils/errors";
import { logger } from "../utils/logger";
import { isDuplicateKey, withTransaction } from "../utils/mongo";
import { notify, notifyAgencyOwner } from "./notification.service";
import { Agency } from "../models/agency.model";
import { Departure } from "../models/departure.model";
import { TourPackage } from "../models/package.model";
import { Payment } from "../models/payment.model";
import { createRefund, processRefund } from "./refund.service";
import { Booking } from "../models/booking.model";
import { computeRefundPercent, refundAmount } from "./refund-policy";
import { createBookingSchema } from "../schemas/bookings.schemas";

type CreateInput = z.infer<typeof createBookingSchema>;

export async function createBooking(touristId: string, input: CreateInput, idempotencyKey: string) {
  const existing = await Booking.findOne({ tourist: touristId, idempotencyKey });
  if (existing) return { booking: existing, replayed: true };

  try {
    const booking = await withTransaction(async (session) => {
      const now = new Date();
      const departure = await Departure.findById(input.departureId).session(session);
      if (!departure) throw Errors.notFound("Departure not found");
      if (departure.status !== "scheduled" || departure.startDate <= now) throw Errors.conflict("This departure is not open for booking", "DEPARTURE_NOT_BOOKABLE");

      const [pkg, agency] = await Promise.all([
        TourPackage.findById(departure.package).session(session),
        Agency.findById(departure.agency).session(session),
      ]);
      if (!pkg || pkg.status !== "published" || !agency || agency.verificationStatus !== "verified") {
        throw Errors.conflict("This trip is not available for booking", "PACKAGE_NOT_BOOKABLE");
      }

      const seats = input.travelers.length;
      // Atomic reservation: succeeds only if enough seats remain (never trust a read-then-write)
      const reserved = await Departure.findOneAndUpdate(
        { _id: departure._id, status: "scheduled", startDate: { $gt: now }, availableSeats: { $gte: seats } },
        { $inc: { availableSeats: -seats } },
        { new: true, session },
      );
      if (!reserved) throw Errors.conflict("Not enough seats available", "SEATS_UNAVAILABLE");

      const subtotal = departure.pricePerPerson * seats; // price always computed server-side
      const [created] = await Booking.create([{
        tourist: touristId,
        agency: departure.agency,
        package: departure.package,
        departure: departure._id,
        travelers: input.travelers,
        travelerCount: seats,
        contact: input.contact,
        notes: input.notes,
        idempotencyKey,
        status: "pending_payment",
        paymentStatus: "unpaid",
        expiresAt: new Date(now.getTime() + env.BOOKING_HOLD_MINUTES * 60_000),
        priceSnapshot: {
          packageTitle: pkg.title,
          pricePerPerson: departure.pricePerPerson,
          currency: departure.currency,
          subtotal, discount: 0, total: subtotal,
          departureStart: departure.startDate,
          departureEnd: departure.endDate,
          cancellationPolicy: pkg.cancellationPolicy,
        },
      }], { session });
      return created;
    });
    return { booking: booking, replayed: false };
  } catch (e) {
    if (isDuplicateKey(e)) {
      const again = await Booking.findOne({ tourist: touristId, idempotencyKey });
      if (again) return { booking: again, replayed: true }; // concurrent duplicate request
    }
    throw e;
  }
}

/**
 * Releases the seats of a pending booking EXACTLY ONCE.
 * The status filter is the transition guard: only the call that flips pending_payment -> to gets a document back.
 */
export async function releasePendingBooking(
  session: ClientSession,
  bookingId: string,
  to: "expired" | "cancelled",
  reason: string,
  opts: { onlyIfExpired?: boolean; cancelledBy?: string } = {},
) {
  const filter: Record<string, unknown> = { _id: bookingId, status: "pending_payment" };
  if (opts.onlyIfExpired) filter.expiresAt = { $lte: new Date() };
  const booking = await Booking.findOneAndUpdate(
    filter,
    { $set: { status: to, cancelledAt: new Date(), cancelReason: reason, paymentStatus: "unpaid", ...(opts.cancelledBy ? { cancelledBy: opts.cancelledBy } : {}) } },
    { new: true, session },
  );
  if (!booking) return null;
  await Departure.updateOne({ _id: booking.departure }, { $inc: { availableSeats: booking.travelerCount } }, { session });
  await Payment.updateMany({ booking: booking._id, status: "pending" }, { $set: { status: "cancelled" } }, { session });
  return booking;
}

export async function expireBooking(bookingId: string): Promise<boolean> {
  const released = await withTransaction((s) => releasePendingBooking(s, bookingId, "expired", "Payment window expired", { onlyIfExpired: true }));
  if (released) await notify(released.tourist, "booking.expired", "Booking expired", `Booking ${released.bookingReference} expired because payment was not completed in time.`, { bookingId: released.id });
  return !!released;
}

export interface Actor { id: string; role: "tourist" | "agency" | "admin" }

/** Cancels a pending or confirmed booking, releases seats once, and creates a policy-based refund when paid. */
export async function cancelBooking(bookingId: string, actor: Actor, reason: string, forceFullRefund = false) {
  const result = await withTransaction(async (session) => {
    const booking = await Booking.findById(bookingId).session(session);
    if (!booking) throw Errors.notFound("Booking not found");
    const prev = booking.status;
    if (prev !== "pending_payment" && prev !== "confirmed") throw Errors.conflict(`A ${prev} booking cannot be cancelled`, "INVALID_STATUS");

    const start = booking.priceSnapshot!.departureStart!;
    if (prev === "confirmed" && actor.role === "tourist" && start <= new Date()) throw Errors.conflict("This trip has already started", "TRIP_STARTED");

    const updated = await Booking.findOneAndUpdate(
      { _id: booking._id, status: prev },
      { $set: { status: "cancelled", cancelledAt: new Date(), cancelReason: reason, cancelledBy: actor.id } },
      { new: true, session },
    );
    if (!updated) throw Errors.conflict("Booking changed while cancelling, please retry", "STATE_CHANGED");

    await Departure.updateOne({ _id: booking.departure }, { $inc: { availableSeats: booking.travelerCount } }, { session });

    let refund = null;
    if (prev === "pending_payment") {
      await Payment.updateMany({ booking: booking._id, status: "pending" }, { $set: { status: "cancelled" } }, { session });
    } else {
      const payment = await Payment.findOne({ booking: booking._id, status: "paid" }).session(session);
      if (payment) {
        const hoursUntilStart = (start.getTime() - Date.now()) / 3_600_000;
        const percent = forceFullRefund || actor.role === "agency" ? 100 : computeRefundPercent(booking.priceSnapshot!.cancellationPolicy as any, hoursUntilStart);
        const amount = refundAmount(payment.amount, percent);
        if (amount > 0) refund = await createRefund({ paymentId: payment.id, amount, reason: `Booking cancelled: ${reason}`, requestedBy: actor.id }, session);
      }
    }
    return { booking: updated, refund };
  });

  if (result.refund) await processRefund(result.refund.id).catch((err) => logger.error({ err }, "processRefund failed"));
  await notify(result.booking.tourist, "booking.cancelled", "Booking cancelled", `Booking ${result.booking.bookingReference} was cancelled.`, { bookingId: result.booking.id });
  if (actor.role !== "agency") await notifyAgencyOwner(result.booking.agency, "booking.cancelled", "Booking cancelled", `Booking ${result.booking.bookingReference} was cancelled.`, { bookingId: result.booking.id });
  return result.booking;
}

export async function completeBooking(agencyId: string, bookingId: string) {
  const booking = await Booking.findOne({ _id: bookingId, agency: agencyId });
  if (!booking) throw Errors.notFound("Booking not found");
  if (booking.status !== "confirmed") throw Errors.conflict("Only confirmed bookings can be completed", "INVALID_STATUS");
  if (booking.priceSnapshot!.departureEnd! > new Date()) throw Errors.conflict("The trip has not ended yet", "TRIP_NOT_ENDED");
  const updated = await Booking.findOneAndUpdate({ _id: booking._id, status: "confirmed" }, { $set: { status: "completed" } }, { new: true });
  if (!updated) throw Errors.conflict("Booking changed, please retry");
  await notify(updated.tourist, "booking.completed", "Trip completed", `How was ${updated.priceSnapshot?.packageTitle}? You can now leave a review.`, { bookingId: updated.id });
  return updated;
}
