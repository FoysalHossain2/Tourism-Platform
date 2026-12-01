import type { Request, Response } from "express";
import { asyncHandler, created, ok } from "../utils/http";
import { Errors } from "../utils/errors";
import { isDuplicateKey } from "../utils/mongo";
import { notify } from "../services/notification.service";
import { Booking } from "../models/booking.model";
import { Departure } from "../models/departure.model";
import { Guide, GuideAssignment } from "../models/guide.model";

export const getMyProfile = asyncHandler(async (req: Request, res: Response) => {
  const guide = await Guide.findOne({ user: req.user!.id }).populate("agency", "name slug");
  if (!guide) throw Errors.notFound("Guide profile not found");
  ok(res, { guide });
});

export const updateMyProfile = asyncHandler(async (req: Request, res: Response) => {
  const guide = await Guide.findOneAndUpdate({ user: req.user!.id }, { $set: req.body }, { new: true, runValidators: true });
  if (!guide) throw Errors.notFound("Guide profile not found");
  ok(res, { guide });
});

export const getMyAssignments = asyncHandler(async (req: Request, res: Response) => {
  const guide = await Guide.findOne({ user: req.user!.id }).select("_id");
  if (!guide) throw Errors.notFound("Guide profile not found");
  const assignments = await GuideAssignment.find({ guide: guide._id, status: "active" }).sort({ createdAt: -1 })
    .populate({ path: "departure", select: "startDate endDate status package", populate: { path: "package", select: "title slug" } })
    .populate("agency", "name slug");
  ok(res, assignments);
});

export const getMyAssignmentById = asyncHandler(async (req: Request, res: Response) => {
  const guide = await Guide.findOne({ user: req.user!.id }).select("_id");
  const assignment = guide && await GuideAssignment.findOne({ _id: req.params.id, guide: guide._id, status: "active" })
    .populate({ path: "departure", select: "startDate endDate status package", populate: { path: "package", select: "title itinerary" } });
  if (!assignment) throw Errors.notFound("Assignment not found");
  const bookings = await Booking.find({ departure: assignment.departure, status: { $in: ["confirmed", "completed"] } }).select("bookingReference travelers.fullName travelers.age contact.phone");
  ok(res, { assignment, manifest: bookings });
});

export const updateAssignmentNotes = asyncHandler(async (req: Request, res: Response) => {
  const guide = await Guide.findOne({ user: req.user!.id }).select("_id");
  const assignment = guide && await GuideAssignment.findOneAndUpdate({ _id: req.params.id, guide: guide._id, status: "active" }, { $set: { guideNotes: req.body.guideNotes } }, { new: true });
  if (!assignment) throw Errors.notFound("Assignment not found");
  ok(res, { assignment });
});

export const assignGuide = asyncHandler(async (req: Request, res: Response) => {
  const agency = req.agency!.id;
  const [guide, departure] = await Promise.all([
    Guide.findOne({ _id: req.body.guideId, agency, verificationStatus: "verified" }),
    Departure.findOne({ _id: req.body.departureId, agency }),
  ]);
  if (!guide) throw Errors.notFound("Guide not found in your agency");
  if (!departure) throw Errors.notFound("Departure not found");
  if (["cancelled", "completed"].includes(departure.status)) throw Errors.conflict("This departure is closed", "INVALID_STATUS");

  // the guide cannot lead two overlapping departures
  const others = await GuideAssignment.find({ guide: guide._id, status: "active" }).select("departure");
  const overlap = await Departure.exists({
    _id: { $in: others.map((o) => o.departure) },
    startDate: { $lte: departure.endDate }, endDate: { $gte: departure.startDate },
  });
  if (overlap) throw Errors.conflict("Guide already has an overlapping assignment", "GUIDE_BUSY");

  try {
    const assignment = await GuideAssignment.create({ guide: guide._id, agency, departure: departure._id, assignedBy: req.user!.id, notes: req.body.notes });
    await notify(guide.user, "guide.assigned", "New trip assignment", "You have been assigned to a departure.", { assignmentId: assignment.id });
    created(res, { assignment });
  } catch (e) {
    if (isDuplicateKey(e)) throw Errors.conflict("Guide is already assigned to this departure", "ALREADY_ASSIGNED");
    throw e;
  }
});

export const removeGuideAssignment = asyncHandler(async (req: Request, res: Response) => {
  const a = await GuideAssignment.findOneAndUpdate({ _id: req.params.id, agency: req.agency!.id, status: "active" }, { $set: { status: "removed" } });
  if (!a) throw Errors.notFound("Assignment not found");
  res.status(204).send();
});

export default { getMyProfile, updateMyProfile, getMyAssignments, getMyAssignmentById, updateAssignmentNotes, assignGuide, removeGuideAssignment };

