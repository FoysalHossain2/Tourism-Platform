import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler, created, ok, pageMeta, paging } from "../utils/http";
import { Errors } from "../utils/errors";
import { AgencyMember } from "../models/agencyMember.model";
import { Refund } from "../models/payment.model";
import { Booking } from "../models/booking.model";
import * as svc from "../services/bookings.service";
import { bookingListQuery, idempotencyHeader } from "../schemas/bookings.schemas";

/** Tourist owner, a member of the booking's agency, or an admin. Anything else gets 404. */
export async function loadVisibleBooking(user: { id: string; role: string }, id: string) {
  const booking = await Booking.findById(id);
  if (!booking) throw Errors.notFound("Booking not found");
  if (user.role === "admin" || booking.tourist.toString() === user.id) return booking;
  if (user.role === "agency" && (await AgencyMember.exists({ user: user.id, agency: booking.agency, status: "active" }))) return booking;
  throw Errors.notFound("Booking not found");
}

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  const key = idempotencyHeader.safeParse(req.header("Idempotency-Key"));
  if (!key.success) throw Errors.badRequest("A valid Idempotency-Key header (8-128 chars) is required", undefined, "IDEMPOTENCY_KEY_REQUIRED");
  const { booking, replayed } = await svc.createBooking(req.user!.id, req.body, key.data);
  if (replayed) return ok(res, { booking, replayed: true });
  created(res, { booking, replayed: false });
});

export const getMyBookings = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof bookingListQuery>;
  const filter = { tourist: req.user!.id, ...(q.status ? { status: q.status } : {}) };
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([
    Booking.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("package", "title slug images"),
    Booking.countDocuments(filter),
  ]);
  ok(res, items, pageMeta(q, total));
});

export const getBookingById = asyncHandler(async (req: Request, res: Response) => {
  ok(res, { booking: await loadVisibleBooking(req.user!, req.params.id) });
});

export const getBookingRefunds = asyncHandler(async (req: Request, res: Response) => {
  const booking = await loadVisibleBooking(req.user!, req.params.id);
  ok(res, await Refund.find({ booking: booking._id }).sort({ createdAt: -1 }));
});

export const cancelBooking = asyncHandler(async (req: Request, res: Response) => {
  const owned = await Booking.exists({ _id: req.params.id, tourist: req.user!.id });
  if (!owned) throw Errors.notFound("Booking not found");
  ok(res, { booking: await svc.cancelBooking(req.params.id, { id: req.user!.id, role: "tourist" }, req.body.reason) });
});

export const getAgencyBookings = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof bookingListQuery>;
  const filter = { agency: req.agency!.id, ...(q.status ? { status: q.status } : {}) };
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([
    Booking.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("tourist", "firstName lastName email phone"),
    Booking.countDocuments(filter),
  ]);
  ok(res, items, pageMeta(q, total));
});

export const updateAgencyBookingStatus = asyncHandler(async (req: Request, res: Response) => {
  const owned = await Booking.exists({ _id: req.params.id, agency: req.agency!.id });
  if (!owned) throw Errors.notFound("Booking not found");
  const { status, reason } = req.body;
  const booking = status === "completed"
    ? await svc.completeBooking(req.agency!.id, req.params.id)
    : await svc.cancelBooking(req.params.id, { id: req.user!.id, role: "agency" }, reason ?? "Cancelled by agency", true);
  ok(res, { booking });
});

export default { loadVisibleBooking, createBooking, getMyBookings, getBookingById, getBookingRefunds, cancelBooking, getAgencyBookings, updateAgencyBookingStatus };

