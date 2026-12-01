import { Schema, model } from "mongoose";

const guideSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User", required: true,
      unique: true
    },
    agency: {
      type: Schema.Types.ObjectId,
      ref: "Agency",
      required: true,
      index: true
    },
    bio: {
      type: String,
      default: "",
      maxlength: 3000
    },
    languages: [String],
    expertise: [String],
    experienceYears: {
      type: Number,
      default: 0,
      min: 0
    },
    verificationStatus: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "verified"
    },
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
export const Guide = model("Guide", guideSchema);

const assignmentSchema = new Schema(
  {
    guide: { type: Schema.Types.ObjectId, ref: "Guide", required: true },
    agency: { type: Schema.Types.ObjectId, ref: "Agency", required: true },
    departure: { type: Schema.Types.ObjectId, ref: "Departure", required: true },
    assignedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["active", "removed"], default: "active" },
    notes: { type: String, maxlength: 2000 }, // agency -> guide
    guideNotes: { type: String, maxlength: 2000 }, // guide -> agency (the only field a guide may edit)
  },
  { timestamps: true },
);
assignmentSchema.index({ guide: 1, departure: 1 }, { unique: true, partialFilterExpression: { status: "active" } });
assignmentSchema.index({ agency: 1, departure: 1 });
export const GuideAssignment = model("GuideAssignment", assignmentSchema);

export default Guide;
