import { Schema, model } from "mongoose";
import { AGENCY_VERIFICATION } from "../constants";

const agencySchema = new Schema(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    slug: {
      type: String,
      required: true,
      unique: true
    },
    description: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: ""
    },
    tradeLicenseNumber: {
      type: String,
      trim: true
    },
    logo: {
      url: String,
      publicId: String
    },
    contact: {
      email: {
        type: String,
        lowercase: true,
        trim: true
      },
      phone: String,
      website: String
    },
    address: {
      line1: String,
      city: String,
      district: String,
      country: {
        type: String,
        default: "Bangladesh"
      }
    },
    verificationStatus: {
      type: String,
      enum: AGENCY_VERIFICATION,
      default: "pending",
      required: true
    },
    verificationNote: String,
    verifiedAt: Date,
    ratingAvg: {
      type: Number,
      default: 0
    },
    ratingCount: {
      type: Number,
      default: 0
    },
  },
  { timestamps: true },
);
agencySchema.index({ verificationStatus: 1, createdAt: -1 });

export const Agency = model("Agency", agencySchema);

export default Agency;
