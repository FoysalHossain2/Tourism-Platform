import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler, created, noContent, ok, pageMeta, paging, paginationQuery } from "../utils/http";
import { Errors } from "../utils/errors";
import { isDuplicateKey } from "../utils/mongo";
import { TourPackage } from "../models/package.model";
import { Wishlist } from "../models/wishlist.model";

export const getMyWishlists = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof paginationQuery>;
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([
    Wishlist.find({ tourist: req.user!.id }).sort({ createdAt: -1 }).skip(skip).limit(limit)
      .populate({ path: "package", select: "title slug images pricing durationDays ratingAvg status" }),
    Wishlist.countDocuments({ tourist: req.user!.id }),
  ]);
  ok(res, items, pageMeta(q, total));
});

export const addToWishlist = asyncHandler(async (req: Request, res: Response) => {
  if (!(await TourPackage.exists({ _id: req.body.packageId, status: "published" }))) throw Errors.notFound("Package not found");
  try {
    created(res, { wishlist: await Wishlist.create({ tourist: req.user!.id, package: req.body.packageId }) });
  } catch (e) {
    if (isDuplicateKey(e)) return ok(res, { wishlist: await Wishlist.findOne({ tourist: req.user!.id, package: req.body.packageId }) });
    throw e;
  }
});

export const removeFromWishlist = asyncHandler(async (req: Request, res: Response) => {
  await Wishlist.deleteOne({ tourist: req.user!.id, package: req.params.packageId });
  noContent(res);
});

export default { getMyWishlists, addToWishlist, removeFromWishlist };

