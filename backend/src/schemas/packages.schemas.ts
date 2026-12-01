import { z } from "zod";
import { PACKAGE_CATEGORIES } from "../constants";
import { objectId, paginationQuery } from "../utils/http";

const image = z.object({ url: z.string().url(), publicId: z.string().optional(), alt: z.string().max(200).optional() });
const itineraryDay = z.object({ day: z.number().int().min(1).max(60), title: z.string().min(1).max(200), description: z.string().max(2000).default("") });
const policyRule = z.object({ hoursBeforeStart: z.number().int().min(0).max(24 * 365), refundPercent: z.number().int().min(0).max(100) });

export const packageBody = z.object({
  destinationId: objectId,
  title: z.string().trim().min(5).max(150),
  summary: z.string().trim().max(300).default(""),
  description: z.string().trim().min(20).max(10000),
  category: z.enum(PACKAGE_CATEGORIES),
  durationDays: z.number().int().min(1).max(60),
  durationNights: z.number().int().min(0).max(60),
  basePrice: z.number().int().positive(), // minor units
  currency: z.string().length(3).toUpperCase().default("BDT"),
  images: z.array(image).max(20).default([]),
  itinerary: z.array(itineraryDay).max(60).default([]),
  inclusions: z.array(z.string().max(200)).max(50).default([]),
  exclusions: z.array(z.string().max(200)).max(50).default([]),
  cancellationPolicy: z.array(policyRule).max(10).default([
    { hoursBeforeStart: 168, refundPercent: 100 },
    { hoursBeforeStart: 72, refundPercent: 50 },
  ]),
});
export const updatePackageSchema = packageBody.partial();

export const publicPackageQuery = paginationQuery.extend({
  q: z.string().trim().max(100).optional(),
  destination: z.string().trim().max(150).optional(), // destination slug
  category: z.enum(PACKAGE_CATEGORIES).optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  minDays: z.coerce.number().int().min(1).optional(),
  maxDays: z.coerce.number().int().min(1).optional(),
  sort: z.enum(["newest", "price_asc", "price_desc", "rating"]).default("newest"),
});
export const agencyPackageQuery = paginationQuery.extend({
  status: z.enum(["draft", "pending_review", "published", "rejected", "archived", "suspended"]).optional(),
});
