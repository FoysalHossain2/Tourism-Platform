import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler, created, ok, pageMeta, paging } from "../utils/http";
import { Errors } from "../utils/errors";
import { Departure } from "../models/departure.model";
import { TourPackage } from "../models/package.model";
import { agencyPackageQuery, publicPackageQuery } from "../schemas/packages.schemas";
import * as svc from "../services/packages.service";

export const getPublicPackages = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof publicPackageQuery>;
  const { items, total } = await svc.searchPublicPackages(q);
  ok(res, items, pageMeta(q, total));
});

export const getPackageDepartures = asyncHandler(async (req: Request, res: Response) => {
  const pkg = await TourPackage.findOne({ _id: req.params.id, status: "published" }).select("_id");
  if (!pkg) throw Errors.notFound("Package not found");
  const departures = await Departure.find({ package: pkg._id, status: "scheduled", startDate: { $gt: new Date() } }).sort({ startDate: 1 }).limit(100);
  ok(res, departures);
});

export const getPackageBySlug = asyncHandler(async (req: Request, res: Response) => {
  const pkg = await TourPackage.findOne({ slug: req.params.slug, status: "published" })
    .populate("destination", "name slug images location").populate("agency", "name slug logo ratingAvg ratingCount");
  if (!pkg) throw Errors.notFound("Package not found");
  ok(res, { package: pkg });
});

export const createPackage = asyncHandler(async (req: Request, res: Response) => {
  created(res, { package: await svc.createPackage(req.agency!.id, req.body) });
});

export const getAgencyPackages = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as z.infer<typeof agencyPackageQuery>;
  const filter = { agency: req.agency!.id, ...(q.status ? { status: q.status } : {}) };
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([
    TourPackage.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit).populate("destination", "name slug"),
    TourPackage.countDocuments(filter),
  ]);
  ok(res, items, pageMeta(q, total));
});

export const getAgencyPackageById = asyncHandler(async (req: Request, res: Response) => {
  ok(res, { package: await svc.getOwnedPackage(req.agency!.id, req.params.id) });
});

export const updatePackage = asyncHandler(async (req: Request, res: Response) => {
  ok(res, { package: await svc.updatePackage(req.agency!.id, req.params.id, req.body) });
});

export const submitPackage = asyncHandler(async (req: Request, res: Response) => {
  ok(res, { package: await svc.submitPackage(req.agency!.id, req.params.id) });
});

export const archivePackage = asyncHandler(async (req: Request, res: Response) => {
  await svc.archivePackage(req.agency!.id, req.params.id); // soft delete: bookings keep their snapshots
  res.status(204).send();
});

export default { getPublicPackages, getPackageDepartures, getPackageBySlug, createPackage, getAgencyPackages, getAgencyPackageById, updatePackage, submitPackage, archivePackage };

