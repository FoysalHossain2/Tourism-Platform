import { Types } from "mongoose";
import { Agency } from "../models/agency.model";
import { TourPackage } from "../models/package.model";
import { Review } from "../models/review.model";

/** Recomputes cached rating stats from approved reviews (no drift under edits/deletes/moderation). */
export async function recalcRatings(packageId: Types.ObjectId | string, agencyId: Types.ObjectId | string) {
  const stat = async (match: Record<string, unknown>) => {
    const r = await Review.aggregate([{ $match: { ...match, moderationStatus: "approved" } }, { $group: { _id: null, avg: { $avg: "$rating" }, count: { $sum: 1 } } }]);
    return { ratingAvg: r[0] ? Math.round(r[0].avg * 10) / 10 : 0, ratingCount: r[0]?.count ?? 0 };
  };
  await Promise.all([
    TourPackage.updateOne({ _id: packageId }, { $set: await stat({ package: new Types.ObjectId(String(packageId)) }) }),
    Agency.updateOne({ _id: agencyId }, { $set: await stat({ agency: new Types.ObjectId(String(agencyId)) }) }),
  ]);
}
