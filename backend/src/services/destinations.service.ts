import { z } from "zod";
import { DESTINATION_CATEGORIES } from "../constants";
import { Errors } from "../utils/errors";
import { escapeRegex, paginationQuery, paging } from "../utils/http";
import { uniqueSlug } from "../utils/slug";
import { Destination } from "../models/destination.model";

const image = z.object({ url: z.string().url(), publicId: z.string().optional(), alt: z.string().max(200).optional() });
const location = z.object({
  type: z.literal("Point").default("Point"),
  coordinates: z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)]),
});
export const destinationBody = z.object({
  name: z.string().trim().min(2).max(150),
  country: z.string().trim().default("Bangladesh"),
  region: z.string().trim().max(100).optional(),
  division: z.string().trim().max(100).optional(),
  district: z.string().trim().max(100).optional(),
  description: z.string().trim().max(10000).default(""),
  image: z.string().url().optional(),
  images: z.array(image).max(20).default([]),
  category: z.enum(DESTINATION_CATEGORIES).default("other"),
  rating: z.number().min(0).max(5).default(4.8),
  reviewCount: z.number().int().min(0).default(0),
  price: z.number().min(0).default(0),
  days: z.number().int().min(1).default(2),
  people: z.string().trim().max(40).default("1-8"),
  highlights: z.array(z.string().max(200)).max(30).default([]),
  featured: z.boolean().default(false),
  location: location.optional(),
  status: z.enum(["active", "inactive"]).default("active"),
});
export const destinationUpdate = destinationBody.partial();

export const destinationListQuery = paginationQuery.extend({
  q: z.string().trim().max(100).optional(),
  category: z.enum(DESTINATION_CATEGORIES).optional(),
  country: z.string().trim().max(100).optional(),
  region: z.string().trim().max(100).optional(),
  division: z.string().trim().max(100).optional(),
  featured: z.enum(["true", "false"]).optional(),
  lng: z.coerce.number().min(-180).max(180).optional(),
  lat: z.coerce.number().min(-90).max(90).optional(),
  radiusKm: z.coerce.number().min(1).max(500).default(50),
  north: z.coerce.number().min(-90).max(90).optional(),
  south: z.coerce.number().min(-90).max(90).optional(),
  east: z.coerce.number().min(-180).max(180).optional(),
  west: z.coerce.number().min(-180).max(180).optional(),
});

export async function listDestinations(q: z.infer<typeof destinationListQuery>, includeInactive = false) {
  const filter: Record<string, any> = includeInactive ? {} : { status: "active" };
  if (q.q) filter.name = { $regex: escapeRegex(q.q), $options: "i" };
  if (q.category) filter.category = q.category;
  if (q.country) filter.country = { $regex: `^${escapeRegex(q.country)}$`, $options: "i" };
  if (q.region) {
    const rx = { $regex: `^${escapeRegex(q.region)}$`, $options: "i" };
    filter.$or = [{ region: rx }, { division: rx }];
  }
  if (q.division) filter.division = { $regex: `^${escapeRegex(q.division)}$`, $options: "i" };
  if (q.featured) filter.featured = q.featured === "true";

    const hasBounds = [q.north, q.south, q.east, q.west].every((v) => v !== undefined);
    if (hasBounds) {
      filter.location = {
        $geoWithin: {
          $box: [
            [q.west!, q.south!],
            [q.east!, q.north!],
          ],
        },
      };
    } else if (q.lng !== undefined && q.lat !== undefined) {
      filter.location = { $nearSphere: { $geometry: { type: "Point", coordinates: [q.lng, q.lat] }, $maxDistance: q.radiusKm * 1000 } };
    }
    const { skip, limit } = paging(q);
    // $nearSphere cannot be combined with countDocuments, so use $geoWithin for the count in that case
    const countFilter = { ...filter };
      if (!hasBounds && q.lng !== undefined && q.lat !== undefined) {
        countFilter.location = { $geoWithin: { $centerSphere: [[q.lng, q.lat], q.radiusKm / 6378.1] } };
      }
      const sortOrder: Record<string, 1 | -1> | undefined = hasBounds
        ? { rating: -1, featured: -1, name: 1 }
        : q.lng !== undefined
          ? undefined
          : { featured: -1, rating: -1, name: 1 };
      const [items, total] = await Promise.all([
        Destination.find(filter).sort(sortOrder).skip(skip).limit(limit).lean(),
        Destination.countDocuments(countFilter),
      ]);
      return { items, total };
    }

    export async function getDestinationRegions() {
      return Destination.aggregate([
        {
          $match: {
            status: "active",
            "location.coordinates.0": { $exists: true },
            "location.coordinates.1": { $exists: true },
          },
        },
        {
          $project: {
            country: { $ifNull: ["$country", "Other"] },
            region: {
              $ifNull: [
                "$region",
                { $ifNull: ["$division", { $ifNull: ["$district", "Other"] }] },
              ],
            },
            coordinates: "$location.coordinates",
          },
        },
        {
          $group: {
            _id: { country: "$country", region: "$region" },
            count: { $sum: 1 },
            lat: { $avg: { $arrayElemAt: ["$coordinates", 1] } },
            lng: { $avg: { $arrayElemAt: ["$coordinates", 0] } },
          },
        },
        {
          $group: {
            _id: "$_id.country",
            regions: {
              $push: { name: "$_id.region", count: "$count", lat: "$lat", lng: "$lng" },
            },
          },
        },
        { $sort: { _id: 1 } },
      ]);
    }

    export async function createDestination(input: z.infer<typeof destinationBody>) {
      const slug = await uniqueSlug(Destination, input.name);
      return Destination.create({ ...input, slug });
    }

    export async function updateDestination(id: string, input: z.infer<typeof destinationUpdate>) {
      const dest = await Destination.findByIdAndUpdate(id, { $set: input }, { new: true, runValidators: true });
      if (!dest) throw Errors.notFound("Destination not found");
      return dest;
    }
