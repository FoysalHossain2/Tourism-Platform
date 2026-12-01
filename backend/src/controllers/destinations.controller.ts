import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler, ok, pageMeta } from "../utils/http";
import { Errors } from "../utils/errors";
import { Destination } from "../models/destination.model";
import { destinationListQuery, getDestinationRegions as fetchRegions, listDestinations } from "../services/destinations.service";

export const getDestinations = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof destinationListQuery>;
  const { items, total } = await listDestinations(q);
  ok(res, items, pageMeta(q, total));
});

export const getDestinationRegions = asyncHandler(async (_req: Request, res: Response) => {
  const regions = await fetchRegions();
  ok(res, regions);
});

export const getFeaturedDestinations = asyncHandler(async (_req: Request, res: Response) => {
  ok(res, await Destination.find({ status: "active", featured: true }).sort({ name: 1 }).limit(12));
});

export const getDestinationBySlug = asyncHandler(async (req: Request, res: Response) => {
  const destination = await Destination.findOne({ slug: req.params.slug, status: "active" });
  if (!destination) throw Errors.notFound("Destination not found");
  ok(res, { destination });
});

export default { getDestinations, getDestinationRegions, getFeaturedDestinations, getDestinationBySlug };

