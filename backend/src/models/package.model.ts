import { Schema, model } from "mongoose";
import { PACKAGE_CATEGORIES, PACKAGE_STATUS } from "../constants";

const packageSchema = new Schema(
  {
    agency: {
      type: Schema.Types.ObjectId,
      ref: "Agency",
      required: true
    },
    destination: {
      type: Schema.Types.ObjectId,
      ref: "Destination",
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    slug: { type: String, required: true, unique: true },
    summary: { type: String, trim: true, maxlength: 300, default: "" },
    description: { type: String, required: true },
    category: { type: String, enum: PACKAGE_CATEGORIES, required: true },
    durationDays: { type: Number, required: true, min: 1 },
    durationNights: { type: Number, required: true, min: 0 },
    pricing: {
      basePrice: { type: Number, required: true, min: 1 }, // minor units (e.g. paisa); "from" price for display
      currency: { type: String, required: true, default: "BDT" },
    },
    images: [{ url: String, publicId: String, alt: String, _id: false }],
    itinerary: [{ day: Number, title: String, description: String, _id: false }],
    inclusions: [String],
    exclusions: [String],
    cancellationPolicy: [{ hoursBeforeStart: Number, refundPercent: Number, _id: false }],
    status: { type: String, enum: PACKAGE_STATUS, default: "draft", required: true },
    moderationNote: String,
    submittedAt: Date,
    publishedAt: Date,
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);
packageSchema.index({ agency: 1, status: 1 });
packageSchema.index({ destination: 1, status: 1 });
packageSchema.index({ status: 1, "pricing.basePrice": 1 });
packageSchema.index({ title: "text", summary: "text" });

export const TourPackage = model("TourPackage", packageSchema);

export default TourPackage;
