import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler, ok, pageMeta } from "../utils/http";
import { Errors } from "../utils/errors";
import { Destination } from "../models/destination.model";
import { DESTINATION_CATEGORIES } from "../constants";
import { uniqueSlug } from "../utils/slug";
import uploadOnCloudinary from "../utils/cloudinary";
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

export const submitDestination = asyncHandler(async (req: Request, res: Response) => {
    const rawData = typeof req.body?.data === "string" ? JSON.parse(req.body.data) : req.body;
    if (!rawData || !rawData.name || !rawData.country) {
      throw Errors.badRequest("Place name and country are required");
    }

    const files = (req.files as Express.Multer.File[]) || [];
    const uploadedImages: { url: string; publicId?: string; alt?: string }[] = [];

        for (const file of files) {
          const uploaded = await uploadOnCloudinary(file.path);
          if (uploaded?.url) {
            uploadedImages.push({ url: uploaded.url, publicId: uploaded.publicId, alt: rawData.name });
          }
        }

          if (Array.isArray(rawData.photos)) {
            for (const p of rawData.photos) {
              if (p?.url && typeof p.url === "string" && p.url.startsWith("http")) {
                uploadedImages.push({ url: p.url, alt: p.name || rawData.name });
              }
            }
          }

        const rawCategory = String(rawData.category || "other").toLowerCase();
        const category = (DESTINATION_CATEGORIES as readonly string[]).includes(rawCategory)
          ? (rawCategory as (typeof DESTINATION_CATEGORIES)[number])
          : "other";

        const lat = Number(rawData.lat);
        const lng = Number(rawData.lng);
        const hasCoords = Number.isFinite(lat) && Number.isFinite(lng);

        const slug = await uniqueSlug(Destination, rawData.name);
        const destination = await Destination.create({
          name: String(rawData.name).trim(),
          slug,
          country: String(rawData.country).trim(),
          region: String(rawData.city || rawData.state || rawData.country).trim(),
          division: String(rawData.state || rawData.city || "").trim() || undefined,
          district: String(rawData.city || "").trim() || undefined,
          description: String(rawData.description || rawData.shortBio || "").trim(),
          image: uploadedImages[0]?.url,
          images: uploadedImages,
          category,
          highlights: Array.isArray(rawData.highlights) ? rawData.highlights : [],
          featured: true,
          status: "active",
          ...(hasCoords ? { location: { type: "Point", coordinates: [lng, lat] } } : {}),
        });

        res.status(201).json({ success: true, data: { destination } });
      });

export default { getDestinations, getDestinationRegions, getFeaturedDestinations, getDestinationBySlug, submitDestination };
