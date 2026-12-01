import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler, created, ok, pageMeta, paging, paginationQuery } from "../utils/http";
import { Errors } from "../utils/errors";
import { isDuplicateKey } from "../utils/mongo";
import { Booking } from "../models/booking.model";
import { Review } from "../models/review.model";
import { recalcRatings } from "../services/reviews.service";

export const createReview = asyncHandler(async (req: Request, res: Response) => {
  const booking = await Booking.findOne({ _id: req.body.bookingId, tourist: req.user!.id });
  if (!booking) throw Errors.notFound("Booking not found");
  const ended = booking.priceSnapshot!.departureEnd! <= new Date();
  if (!["confirmed", "completed"].includes(booking.status) || !ended) {
    throw Errors.conflict("You can review a trip only after it has ended", "NOT_REVIEWABLE");
  }
  try {
    const review = await Review.create({ tourist: req.user!.id, package: booking.package, agency: booking.agency, booking: booking._id, rating: req.body.rating, comment: req.body.comment });
    await recalcRatings(booking.package, booking.agency);
    created(res, { review });
  } catch (e) {
    if (isDuplicateKey(e)) throw Errors.conflict("You have already reviewed this booking", "ALREADY_REVIEWED");
    throw e;
  }
});

export const getPackageReviews = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof paginationQuery>;
  const filter = { package: req.params.id, moderationStatus: "approved" as const };
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([
    Review.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("tourist", "firstName lastName avatar"),
    Review.countDocuments(filter),
  ]);
  ok(res, items, pageMeta(q, total));
});

export const updateReview = asyncHandler(async (req: Request, res: Response) => {
  const review = await Review.findOneAndUpdate({ _id: req.params.id, tourist: req.user!.id }, { $set: req.body }, { new: true, runValidators: true });
  if (!review) throw Errors.notFound("Review not found");
  await recalcRatings(review.package, review.agency);
  ok(res, { review });
});

export const deleteReview = asyncHandler(async (req: Request, res: Response) => {
  const filter = req.user!.role === "admin" ? { _id: req.params.id } : { _id: req.params.id, tourist: req.user!.id };
  const review = await Review.findOneAndDelete(filter);
  if (!review) throw Errors.notFound("Review not found");
  await recalcRatings(review.package, review.agency);
  res.status(204).send();
});

export default { createReview, getPackageReviews, updateReview, deleteReview };

