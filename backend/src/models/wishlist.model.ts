import { Schema, model } from "mongoose";

const wishlistSchema = new Schema(
  {
    tourist: { type: Schema.Types.ObjectId, ref: "User", required: true },
    package: { type: Schema.Types.ObjectId, ref: "TourPackage", required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);
wishlistSchema.index({ tourist: 1, package: 1 }, { unique: true });
export const Wishlist = model("Wishlist", wishlistSchema);

export default Wishlist;
