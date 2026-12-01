import { Schema, model } from "mongoose";
import { MEMBER_ROLES } from "../constants";

const agencyMemberSchema = new Schema(
  {
    agency: { type: Schema.Types.ObjectId, ref: "Agency", required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    memberRole: { type: String, enum: MEMBER_ROLES, required: true },
    invitedBy: { type: Schema.Types.ObjectId, ref: "User" },
    status: { type: String, enum: ["active", "removed"], default: "active" },
  },
  { timestamps: true },
);
agencyMemberSchema.index({ agency: 1, user: 1 }, { unique: true });
// A user can belong to at most one active agency
agencyMemberSchema.index({ user: 1 }, { unique: true, partialFilterExpression: { status: "active" } });

export const AgencyMember = model("AgencyMember", agencyMemberSchema);

export default AgencyMember;
