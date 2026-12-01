import { Schema, model } from "mongoose";

const reviewSchema = new Schema(
  {
    tourist: { type: Schema.Types.ObjectId, ref: "User", required: true },
    package: { type: Schema.Types.ObjectId, ref: "TourPackage", required: true },
    agency: { type: Schema.Types.ObjectId, ref: "Agency", required: true },
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true, unique: true }, // one review per booking
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true, maxlength: 3000, default: "" },
    moderationStatus: { type: String, enum: ["approved", "hidden"], default: "approved" },
  },
  { timestamps: true },
);
reviewSchema.index({ package: 1, moderationStatus: 1, createdAt: -1 });
export const Review = model("Review", reviewSchema);

export default Review;
