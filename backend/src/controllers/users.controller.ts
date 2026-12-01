import type { Request, Response } from "express";
import argon2 from "argon2";
import { asyncHandler, ok } from "../utils/http";
import { Errors } from "../utils/errors";
import { hashPassword, revokeAllSessions } from "../services/auth.service";
import { Booking } from "../models/booking.model";
import { User } from "../models/user.model";

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  ok(res, { user: await User.findById(req.user!.id) });
});

export const updateMe = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate(req.user!.id, { $set: req.body }, { new: true, runValidators: true });
  ok(res, { user });
});

export const changePassword = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user!.id).select("+passwordHash");
  if (!user || !(await argon2.verify(user.passwordHash, req.body.currentPassword))) {
    throw Errors.badRequest("Current password is incorrect", undefined, "WRONG_PASSWORD");
  }
  user.passwordHash = await hashPassword(req.body.newPassword);
  await user.save();
  await revokeAllSessions(user.id); // other devices must sign in again
  ok(res, { message: "Password changed. Please sign in again." });
});

export const requestAccountDeletion = asyncHandler(async (req: Request, res: Response) => {
  const upcoming = await Booking.exists({
    tourist: req.user!.id,
    status: { $in: ["pending_payment", "confirmed"] },
    "priceSnapshot.departureEnd": { $gte: new Date() },
  });
  if (upcoming) throw Errors.conflict("Cancel or complete your active bookings before requesting deletion", "ACTIVE_BOOKINGS");
  await User.updateOne({ _id: req.user!.id }, { $set: { status: "pending_deletion", deletionRequestedAt: new Date() } });
  await revokeAllSessions(req.user!.id);
  ok(res, { message: "Deletion requested. Your data will be removed according to the retention policy." });
});

export default { getMe, updateMe, changePassword, requestAccountDeletion };

