import { Schema, model } from "mongoose";
import { DESTINATION_CATEGORIES } from "../constants";

const destinationSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, required: true, unique: true },
    country: { type: String, required: true, default: "Bangladesh", index: true },
    region: { type: String, trim: true, index: true },
    division: String,
    district: String,
    description: { type: String, default: "" },
    image: String,
    images: [{ url: String, publicId: String, alt: String, _id: false }],
    category: { type: String, enum: DESTINATION_CATEGORIES, default: "other" },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    price: { type: Number, default: 0, min: 0 },
    days: { type: Number, default: 2, min: 1 },
    people: { type: String, default: "1-8" },
    highlights: [String],
    featured: { type: Boolean, default: false },
    location: {
      type: { type: String, enum: ["Point"] },
      coordinates: { type: [Number] }, // [lng, lat]
    },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true },
);
destinationSchema.index({ location: "2dsphere" }, { sparse: true });
destinationSchema.index({ status: 1, featured: 1 });
destinationSchema.index({ country: 1, region: 1 });
destinationSchema.index({ name: "text", description: "text" });

export const Destination = model("Destination", destinationSchema);

export default Destination;
