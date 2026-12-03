import type { Request, Response } from "express";
import fs from "fs/promises";
import { z } from "zod";
import { asyncHandler, created, ok, pageMeta } from "../utils/http";
import { Errors } from "../utils/errors";
import { Destination } from "../models/destination.model";
import {
  createDestinationSubmission,
  destinationListQuery,
  destinationSubmissionBody,
  getDestinationRegions as fetchRegions,
  listDestinations,
} from "../services/destinations.service";
import uploadOnCloudinary from "../utils/cloudinary";
import { env } from "../config/env";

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
  const files = Array.isArray(req.files) ? req.files : [];
  let input: z.infer<typeof destinationSubmissionBody>;

  try {
    if (typeof req.body.data !== "string") throw Errors.badRequest("Destination data is required");
    input = destinationSubmissionBody.parse(JSON.parse(req.body.data));
  } catch (error) {
    await Promise.all(files.map((file) => fs.unlink(file.path).catch(() => undefined)));
    if (error instanceof SyntaxError) throw Errors.badRequest("Destination data must be valid JSON");
    throw error;
  }

  const filesById = new Map(
    files.map((file) => [file.originalname.replace(/\.[^.]+$/, ""), file]),
  );
  const resolvedPhotos: { url: string; publicId?: string; alt: string }[] = [];

  try {
    for (const photo of input.photos) {
      const file = filesById.get(photo.id);
      if (file) {
        filesById.delete(photo.id);
        const uploaded = await uploadOnCloudinary(file.path);
        if (!uploaded) throw Errors.badGateway(`Unable to upload photo "${photo.name}"`);
        resolvedPhotos.push({
          url: new URL(uploaded.url, env.API_BASE_URL).toString(),
          ...(uploaded.publicId ? { publicId: uploaded.publicId } : {}),
          alt: photo.name,
        });
      } else if (photo.url) {
        resolvedPhotos.push({ url: photo.url, alt: photo.name });
      } else {
        throw Errors.badRequest(`Photo "${photo.name}" was not included in the upload`);
      }
    }

    if (filesById.size > 0) {
      throw Errors.badRequest("The upload contains photos that are not in the destination data");
    }

    const destination = await createDestinationSubmission(input, resolvedPhotos);
    created(res, { destination });
  } finally {
    await Promise.all([...filesById.values()].map((file) => fs.unlink(file.path).catch(() => undefined)));
  }
});

export default { getDestinations, getDestinationRegions, getFeaturedDestinations, getDestinationBySlug, submitDestination };

