import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler, created, escapeRegex, ok, pageMeta, paging, paginationQuery } from "../utils/http";
import { Errors } from "../utils/errors";
import { withTransaction } from "../utils/mongo";
import { audit } from "../services/audit.service";
import { notify } from "../services/notification.service";
import { ROLES, USER_STATUS, AGENCY_VERIFICATION, BOOKING_STATUS } from "../constants";
import { User } from "../models/user.model";
import { Agency } from "../models/agency.model";
import { AgencyMember } from "../models/agencyMember.model";
import { TourPackage } from "../models/package.model";
import { Booking } from "../models/booking.model";
import { Payment } from "../models/payment.model";
import { Review } from "../models/review.model";
import { recalcRatings } from "../services/reviews.service";
import { Destination } from "../models/destination.model";
import { createDestination, destinationListQuery, listDestinations, updateDestination } from "../services/destinations.service";
import { revokeAllSessions } from "../services/auth.service";
import { AuditLog } from "../models/auditLog.model";

export const userListQuery = paginationQuery.extend({ role: z.enum(ROLES).optional(), status: z.enum(USER_STATUS).optional(), q: z.string().trim().max(100).optional() });
export const agencyListQuery = paginationQuery.extend({ status: z.enum(AGENCY_VERIFICATION).optional() });
export const bookingListQuery = paginationQuery.extend({ status: z.enum(BOOKING_STATUS).optional() });

export const getDashboard = asyncHandler(async (_req: Request, res: Response) => {
  const [users, agencies, pendingAgencies, pendingPackages, bookings, revenue] = await Promise.all([
    User.aggregate([{ $group: { _id: "$role", count: { $sum: 1 } } }]),
    Agency.countDocuments({ verificationStatus: "verified" }),
    Agency.countDocuments({ verificationStatus: "pending" }),
    TourPackage.countDocuments({ status: "pending_review" }),
    Booking.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Payment.aggregate([{ $match: { paidAt: { $exists: true } } }, { $group: { _id: "$currency", gross: { $sum: "$amount" } } }]),
  ]);
  ok(res, {
    usersByRole: Object.fromEntries(users.map((u: any) => [u._id, u.count])),
    verifiedAgencies: agencies, pendingAgencies, pendingPackages,
    bookingsByStatus: Object.fromEntries(bookings.map((b: any) => [b._id, b.count])),
    grossRevenue: revenue.map((r) => ({ currency: r._id, amount: r.gross })),
  });
});

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof userListQuery>;
  const filter: Record<string, unknown> = {};
  if (q.role) filter.role = q.role;
  if (q.status) filter.status = q.status;
  if (q.q) { const rx = { $regex: escapeRegex(q.q), $options: "i" }; filter.$or = [{ email: rx }, { firstName: rx }, { lastName: rx }]; }
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit), User.countDocuments(filter)]);
  ok(res, items, pageMeta(q, total));
});

export const updateUserStatus = asyncHandler(async (req: Request, res: Response) => {
  if (req.params.id === req.user!.id) throw Errors.conflict("You cannot change your own status", "SELF_ACTION");
  const before = await User.findById(req.params.id);
  if (!before) throw Errors.notFound("User not found");
  const user = await User.findByIdAndUpdate(req.params.id, { $set: { status: req.body.status } }, { new: true });
  if (req.body.status === "suspended") await revokeAllSessions(req.params.id);
  await audit(req, "user.status.changed", "user", req.params.id, { status: before.status }, { status: req.body.status });
  ok(res, { user });
});

export const getAgencies = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof agencyListQuery>;
  const filter = q.status ? { verificationStatus: q.status } : {};
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([Agency.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("owner", "firstName lastName email"), Agency.countDocuments(filter)]);
  ok(res, items, pageMeta(q, total));
});

export const verifyAgency = asyncHandler(async (req: Request, res: Response) => {
  const before = await Agency.findById(req.params.id);
  if (!before) throw Errors.notFound("Agency not found");
  const { status, note } = req.body;
  const agency = await withTransaction(async (session) => {
    const a = await Agency.findByIdAndUpdate(before._id, { $set: { verificationStatus: status, verificationNote: note, verifiedAt: status === "verified" ? new Date() : undefined } }, { new: true, session });
    if (status === "verified") {
      // approved agencies' members get the agency role
      const members = await AgencyMember.find({ agency: before._id, status: "active" }).session(session);
      await User.updateMany({ _id: { $in: members.map((m) => m.user) }, role: "tourist" }, { $set: { role: "agency" } }, { session });
    } else {
      // withdrawn approval takes live packages offline
      await TourPackage.updateMany({ agency: before._id, status: "published" }, { $set: { status: "suspended" } }, { session });
    }
    return a;
  });
  await audit(req, "agency.verification.changed", "agency", req.params.id, { status: before.verificationStatus }, { status, note });
  await notify(before.owner, "agency.verification", `Agency ${status}`, note ?? `Your agency application is now ${status}.`, { agencyId: before.id });
  ok(res, { agency });
});

export const getPendingPackages = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof paginationQuery>;
  const { skip, limit } = paging(q);
  const filter = { status: "pending_review" as const };
  const [items, total] = await Promise.all([
    TourPackage.find(filter).sort({ submittedAt: 1 }).skip(skip).limit(limit).populate("agency", "name slug verificationStatus").populate("destination", "name"),
    TourPackage.countDocuments(filter),
  ]);
  ok(res, items, pageMeta(q, total));
});

export const moderatePackage = asyncHandler(async (req: Request, res: Response) => {
  const pkg = await TourPackage.findById(req.params.id);
  if (!pkg) throw Errors.notFound("Package not found");
  if (pkg.status !== "pending_review") throw Errors.conflict("Only packages pending review can be moderated", "INVALID_STATUS");
  const agency = await Agency.findById(pkg.agency);
  if (req.body.decision === "approve" && agency?.verificationStatus !== "verified") {
    throw Errors.conflict("Unverified agencies cannot publish packages", "AGENCY_NOT_VERIFIED");
  }
  const approve = req.body.decision === "approve";
  const updated = await TourPackage.findOneAndUpdate(
    { _id: pkg._id, status: "pending_review" },
    { $set: { status: approve ? "published" : "rejected", moderationNote: req.body.note, ...(approve ? { publishedAt: new Date() } : {}) } },
    { new: true },
  );
  if (!updated) throw Errors.conflict("Package was already moderated", "STATE_CHANGED");
  await audit(req, `package.${req.body.decision}`, "package", pkg.id, { status: pkg.status }, { status: updated.status, note: req.body.note });
  if (agency) await notify(agency.owner, "package.moderated", approve ? "Package approved" : "Package rejected", req.body.note ?? `"${pkg.title}" was ${approve ? "approved" : "rejected"}.`, { packageId: pkg.id });
  ok(res, { package: updated });
});

export const getBookings = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof bookingListQuery>;
  const filter = q.status ? { status: q.status } : {};
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([Booking.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit), Booking.countDocuments(filter)]);
  ok(res, items, pageMeta(q, total));
});

export const moderateReview = asyncHandler(async (req: Request, res: Response) => {
  const review = await Review.findByIdAndUpdate(req.params.id, { $set: { moderationStatus: req.body.moderationStatus } }, { new: true });
  if (!review) throw Errors.notFound("Review not found");
  await recalcRatings(review.package, review.agency);
  await audit(req, "review.moderated", "review", review.id, undefined, { moderationStatus: req.body.moderationStatus });
  ok(res, { review });
});

export const getAuditLogs = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as { page: number; limit: number; resourceType?: string };
  const filter = q.resourceType ? { resourceType: q.resourceType } : {};
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([AuditLog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("actor", "email role"), AuditLog.countDocuments(filter)]);
  ok(res, items, pageMeta(q, total));
});

export const getDestinations = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof destinationListQuery>;
  const { items, total } = await listDestinations(q, true);
  ok(res, items, pageMeta(q, total));
});

export const createDestinationHandler = asyncHandler(async (req: Request, res: Response) => {
  const destination = await createDestination(req.body);
  await audit(req, "destination.created", "destination", destination.id, undefined, { name: destination.name });
  created(res, { destination });
});

export const updateDestinationHandler = asyncHandler(async (req: Request, res: Response) => {
  const destination = await updateDestination(req.params.id, req.body);
  await audit(req, "destination.updated", "destination", destination.id, undefined, req.body);
  ok(res, { destination });
});

export const deleteDestinationHandler = asyncHandler(async (req: Request, res: Response) => {
  const d = await Destination.findByIdAndUpdate(req.params.id, { $set: { status: "inactive" } }); // deactivate, keep references valid
  if (!d) throw Errors.notFound("Destination not found");
  await audit(req, "destination.deactivated", "destination", d.id);
  res.status(204).send();
});

export default {
  getDashboard,
  getUsers,
  updateUserStatus,
  getAgencies,
  verifyAgency,
  getPendingPackages,
  moderatePackage,
  getBookings,
  moderateReview,
  getAuditLogs,
  getDestinations,
  createDestinationHandler,
  updateDestinationHandler,
  deleteDestinationHandler,
};
