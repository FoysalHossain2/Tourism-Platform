import type { Request, Response } from "express";
import { Types } from "mongoose";
import { asyncHandler, created, ok } from "../utils/http";
import { Errors } from "../utils/errors";
import { isDuplicateKey, withTransaction } from "../utils/mongo";
import { uniqueSlug } from "../utils/slug";
import { hashPassword } from "../services/auth.service";
import { randomToken, sha256 } from "../utils/tokens";
import { sendEmail } from "../services/email.service";
import { env } from "../config/env";
import { User } from "../models/user.model";
import { Booking } from "../models/booking.model";
import { Payment, Refund } from "../models/payment.model";
import { TourPackage } from "../models/package.model";
import { Departure } from "../models/departure.model";
import { Guide } from "../models/guide.model";
import { Agency } from "../models/agency.model";
import { AgencyMember } from "../models/agencyMember.model";

export const createAgency = asyncHandler(async (req: Request, res: Response) => {
  if (await AgencyMember.exists({ user: req.user!.id, status: "active" })) {
    throw Errors.conflict("You already belong to an agency", "ALREADY_IN_AGENCY");
  }
  const slug = await uniqueSlug(Agency, req.body.name);
  try {
    const agency = await withTransaction(async (session) => {
      const [a] = await Agency.create([{ ...req.body, slug, owner: req.user!.id, verificationStatus: "pending" }], { session });
      await AgencyMember.create([{ agency: a._id, user: req.user!.id, memberRole: "owner" }], { session });
      return a;
    });
    created(res, { agency });
  } catch (e) {
    if (isDuplicateKey(e)) throw Errors.conflict("You already have an agency application or the name is taken");
    throw e;
  }
});

export const getMyAgency = asyncHandler(async (req: Request, res: Response) => {
  ok(res, { agency: await Agency.findById(req.agency!.id), memberRole: req.agency!.memberRole });
});

export const updateMyAgency = asyncHandler(async (req: Request, res: Response) => {
  const agency = await Agency.findByIdAndUpdate(req.agency!.id, { $set: req.body }, { new: true, runValidators: true });
  ok(res, { agency });
});

export const getAgencyBySlug = asyncHandler(async (req: Request, res: Response) => {
  const agency = await Agency.findOne({ slug: req.params.slug, verificationStatus: "verified" }).select("-owner -tradeLicenseNumber -verificationNote");
  if (!agency) throw Errors.notFound("Agency not found");
  ok(res, { agency });
});

export const getAgencyDashboard = asyncHandler(async (req: Request, res: Response) => {
  const agency = req.agency!.id;
  const since = new Date(Date.now() - 30 * 86_400_000);
  const [packages, bookings, upcomingDepartures, revenue] = await Promise.all([
    TourPackage.aggregate([{ $match: { agency: new Types.ObjectId(agency) } }, { $group: { _id: "$status", count: { $sum: 1 } } }]),
    Booking.aggregate([{ $match: { agency: new Types.ObjectId(agency), createdAt: { $gte: since } } }, { $group: { _id: "$status", count: { $sum: 1 } } }]),
    Departure.countDocuments({ agency, status: "scheduled", startDate: { $gte: new Date() } }),
    Payment.aggregate([{ $match: { agency: new Types.ObjectId(agency), paidAt: { $gte: since }, status: { $in: ["paid", "partially_refunded"] } } }, { $group: { _id: "$currency", gross: { $sum: "$amount" } } }]),
  ]);
  ok(res, {
    packagesByStatus: Object.fromEntries(packages.map((p) => [p._id, p.count])),
    bookingsLast30Days: Object.fromEntries(bookings.map((b) => [b._id, b.count])),
    upcomingDepartures,
    grossRevenueLast30Days: revenue.map((r) => ({ currency: r._id, amount: r.gross })),
  });
});

export const getAgencyRevenue = asyncHandler(async (req: Request, res: Response) => {
  const agency = new Types.ObjectId(req.agency!.id);
  const [gross, refunded, monthly] = await Promise.all([
    Payment.aggregate([{ $match: { agency, paidAt: { $exists: true } } }, { $group: { _id: "$currency", total: { $sum: "$amount" } } }]),
    Refund.aggregate([{ $match: { agency, status: "processed" } }, { $group: { _id: "$currency", total: { $sum: "$amount" } } }]),
    Payment.aggregate([
      { $match: { agency, paidAt: { $exists: true } } },
      { $group: { _id: { y: { $year: "$paidAt" }, m: { $month: "$paidAt" }, c: "$currency" }, total: { $sum: "$amount" } } },
      { $sort: { "_id.y": -1, "_id.m": -1 } }, { $limit: 24 },
    ]),
  ]);
  ok(res, {
    gross: gross.map((g) => ({ currency: g._id, amount: g.total })),
    refunded: refunded.map((g) => ({ currency: g._id, amount: g.total })),
    monthly: monthly.map((m) => ({ year: m._id.y, month: m._id.m, currency: m._id.c, amount: m.total })),
    note: "Amounts are in minor units. Platform commission/payout is not modelled yet.",
  });
});

export const getAgencyMembers = asyncHandler(async (req: Request, res: Response) => {
  const members = await AgencyMember.find({ agency: req.agency!.id, status: "active" }).populate("user", "firstName lastName email phone");
  ok(res, { members });
});

export const addAgencyMember = asyncHandler(async (req: Request, res: Response) => {
  if (req.agency!.memberRole !== "owner") throw Errors.forbidden("Only the agency owner can add members");
  const user = await User.findOne({ email: req.body.email, status: "active" });
  if (!user) throw Errors.notFound("No active user with that email. Ask them to register first.");
  if (user.role === "admin" || user.role === "guide") throw Errors.conflict("This account type cannot join an agency team", "INVALID_MEMBER_ROLE");
  if (await AgencyMember.exists({ user: user._id, status: "active" })) throw Errors.conflict("User already belongs to an agency", "ALREADY_IN_AGENCY");
  const member = await withTransaction(async (session) => {
    const [m] = await AgencyMember.create([{ agency: req.agency!.id, user: user._id, memberRole: req.body.memberRole, invitedBy: req.user!.id }], { session });
    if (user.role === "tourist") await User.updateOne({ _id: user._id }, { $set: { role: "agency" } }, { session });
    return m;
  });
  created(res, { member });
});

export const removeAgencyMember = asyncHandler(async (req: Request, res: Response) => {
  if (req.agency!.memberRole !== "owner") throw Errors.forbidden("Only the agency owner can remove members");
  const member = await AgencyMember.findOne({ _id: req.params.id, agency: req.agency!.id, status: "active" });
  if (!member) throw Errors.notFound("Member not found");
  if (member.memberRole === "owner") throw Errors.conflict("The owner cannot be removed", "CANNOT_REMOVE_OWNER");
  member.status = "removed";
  await member.save();
  await User.updateOne({ _id: member.user, role: "agency" }, { $set: { role: "tourist" } });
  res.status(204).send();
});

export const createGuide = asyncHandler(async (req: Request, res: Response) => {
  const { bio, languages, expertise, experienceYears, ...account } = req.body;
  const resetToken = randomToken();
  let result;
  try {
    result = await withTransaction(async (session) => {
      const [user] = await User.create([{
        ...account,
        role: "guide",
        passwordHash: await hashPassword(randomToken(24)), // unusable until the guide sets a password
        resetTokenHash: sha256(resetToken),
        resetExpires: new Date(Date.now() + 72 * 3_600_000),
      }], { session });
      const [guide] = await Guide.create([{ user: user._id, agency: req.agency!.id, bio, languages, expertise, experienceYears }], { session });
      return { user, guide };
    });
  } catch (e) {
    if (isDuplicateKey(e)) throw Errors.conflict("A user with this email already exists", "EMAIL_TAKEN");
    throw e;
  }
  await sendEmail({ to: result.user.email, subject: "Your Torisom guide account", text: `Set your password (valid 72h): ${env.CLIENT_URL}/reset-password?token=${resetToken}` });
  created(res, { guide: result.guide, user: result.user });
});

export const getAgencyGuides = asyncHandler(async (req: Request, res: Response) => {
  const guides = await Guide.find({ agency: req.agency!.id }).populate("user", "firstName lastName email phone status");
  ok(res, { guides });
});

export default { createAgency, getMyAgency, updateMyAgency, getAgencyBySlug, getAgencyDashboard, getAgencyRevenue, getAgencyMembers, addAgencyMember, removeAgencyMember, createGuide, getAgencyGuides };

