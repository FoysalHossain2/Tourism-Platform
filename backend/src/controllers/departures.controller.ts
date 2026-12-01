import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler, created, ok, pageMeta, paging, paginationQuery, objectId } from "../utils/http";
import { Errors } from "../utils/errors";
import { Booking } from "../models/booking.model";
import { cancelBooking } from "../services/bookings.service";
import { TourPackage } from "../models/package.model";
import { Departure } from "../models/departure.model";

export const listQuery = paginationQuery.extend({ packageId: objectId.optional(), status: z.enum(["scheduled", "closed", "cancelled", "completed"]).optional() });

export const createDeparture = asyncHandler(async (req: Request, res: Response) => {
  const pkg = await TourPackage.findOne({ _id: req.body.packageId, agency: req.agency!.id });
  if (!pkg) throw Errors.notFound("Package not found");
  if (["archived", "rejected"].includes(pkg.status)) throw Errors.conflict("Cannot schedule departures for this package", "INVALID_STATUS");
  const { packageId, ...rest } = req.body;
  const departure = await Departure.create({ ...rest, package: pkg._id, agency: req.agency!.id, availableSeats: rest.totalSeats });
  created(res, { departure });
});

export const getAgencyDepartures = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof listQuery>;
  const filter = { agency: req.agency!.id, ...(q.packageId ? { package: q.packageId } : {}), ...(q.status ? { status: q.status } : {}) };
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([
    Departure.find(filter).sort({ startDate: -1 }).skip(skip).limit(limit).populate("package", "title slug"),
    Departure.countDocuments(filter),
  ]);
  ok(res, items, pageMeta(q, total));
});

export const getDepartureAvailability = asyncHandler(async (req: Request, res: Response) => {
  const d = await Departure.findById(req.params.id).select("status startDate availableSeats totalSeats");
  if (!d) throw Errors.notFound("Departure not found");
  const bookable = d.status === "scheduled" && d.startDate > new Date() && d.availableSeats > 0;
  ok(res, { departureId: d.id, status: d.status, totalSeats: d.totalSeats, availableSeats: d.availableSeats, bookable });
});

export const getDepartureById = asyncHandler(async (req: Request, res: Response) => {
  const d = await Departure.findOne({ _id: req.params.id, status: { $in: ["scheduled", "closed"] } }).populate("package", "title slug");
  if (!d) throw Errors.notFound("Departure not found");
  ok(res, { departure: d });
});

export const updateDeparture = asyncHandler(async (req: Request, res: Response) => {
  const current = await Departure.findOne({ _id: req.params.id, agency: req.agency!.id });
  if (!current) throw Errors.notFound("Departure not found");
  if (["cancelled", "completed"].includes(current.status)) throw Errors.conflict(`A ${current.status} departure cannot be changed`, "INVALID_STATUS");

  const { status, totalSeats, startDate, endDate, pricePerPerson } = req.body;
  const booked = current.totalSeats - current.availableSeats;

  if ((startDate || endDate) && booked > 0) throw Errors.conflict("Departures with bookings cannot be rescheduled", "HAS_BOOKINGS");
  const newStart = startDate ?? current.startDate;
  const newEnd = endDate ?? current.endDate;
  if (newEnd < newStart) throw Errors.unprocessable("endDate must be on or after startDate");
  if (totalSeats !== undefined && totalSeats < booked) throw Errors.conflict(`Cannot reduce seats below the ${booked} already booked`, "SEATS_BELOW_BOOKED");

  const set: Record<string, unknown> = {};
  if (startDate) set.startDate = startDate;
  if (endDate) set.endDate = endDate;
  if (pricePerPerson) set.pricePerPerson = pricePerPerson; // existing bookings keep their price snapshot
  if (status) set.status = status;
  const update: Record<string, unknown> = { $set: set };
  if (totalSeats !== undefined) {
    set.totalSeats = totalSeats;
    update.$inc = { availableSeats: totalSeats - current.totalSeats };
  }
  // optimistic guard: totalSeats must not have changed since we read it
  const updated = await Departure.findOneAndUpdate({ _id: current._id, agency: req.agency!.id, totalSeats: current.totalSeats }, update, { new: true, runValidators: true });
  if (!updated) throw Errors.conflict("Departure changed concurrently, please retry", "STATE_CHANGED");

  if (status === "cancelled") {
    // new bookings are already blocked; cancel active ones with a full refund
    const active = await Booking.find({ departure: updated._id, status: { $in: ["pending_payment", "confirmed"] } }).select("_id");
    for (const b of active) {
      await cancelBooking(b.id, { id: req.user!.id, role: "agency" }, "Departure cancelled by agency", true).catch(() => undefined);
    }
  }
  ok(res, { departure: await Departure.findById(updated._id) });
});

export default { listQuery, createDeparture, getAgencyDepartures, getDepartureAvailability, getDepartureById, updateDeparture };

