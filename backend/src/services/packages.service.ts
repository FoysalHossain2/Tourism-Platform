import { z } from "zod";
import { Errors } from "../utils/errors";
import { escapeRegex, paging } from "../utils/http";
import { uniqueSlug } from "../utils/slug";
import { Destination } from "../models/destination.model";
import { TourPackage } from "../models/package.model";
import { packageBody, publicPackageQuery } from "../schemas/packages.schemas";

type Body = z.infer<typeof packageBody>;

function toDoc(input: Partial<Body>) {
  const { destinationId, basePrice, currency, ...rest } = input;
  const doc: Record<string, unknown> = { ...rest };
  if (destinationId) doc.destination = destinationId;
  if (basePrice !== undefined) doc["pricing.basePrice"] = basePrice;
  if (currency !== undefined) doc["pricing.currency"] = currency;
  return doc;
}

async function assertDestination(id: string) {
  if (!(await Destination.exists({ _id: id, status: "active" }))) throw Errors.unprocessable("Destination does not exist or is inactive", "INVALID_DESTINATION");
}

export async function createPackage(agencyId: string, input: Body) {
  await assertDestination(input.destinationId);
  const slug = await uniqueSlug(TourPackage, input.title);
  const { destinationId, basePrice, currency, ...rest } = input;
  return TourPackage.create({ ...rest, destination: destinationId, pricing: { basePrice, currency }, slug, agency: agencyId, status: "draft" });
}

/** Every agency query is scoped by agency id; a foreign id yields 404, not 403, to avoid leaking existence. */
export async function getOwnedPackage(agencyId: string, id: string) {
  const pkg = await TourPackage.findOne({ _id: id, agency: agencyId });
  if (!pkg) throw Errors.notFound("Package not found");
  return pkg;
}

export async function updatePackage(agencyId: string, id: string, input: Partial<Body>) {
  const pkg = await getOwnedPackage(agencyId, id);
  if (pkg.status === "archived") throw Errors.conflict("Archived packages cannot be edited", "PACKAGE_ARCHIVED");
  if (input.destinationId) await assertDestination(input.destinationId);
  const set: Record<string, unknown> = toDoc(input);
  // Editing live content sends it back through moderation
  if (pkg.status === "published" || pkg.status === "suspended") {
    set.status = "pending_review";
    set.submittedAt = new Date();
  }
  const updated = await TourPackage.findOneAndUpdate({ _id: id, agency: agencyId }, { $set: set }, { new: true, runValidators: true });
  return updated!;
}

export async function submitPackage(agencyId: string, id: string) {
  const pkg = await getOwnedPackage(agencyId, id);
  if (!["draft", "rejected"].includes(pkg.status)) throw Errors.conflict(`A ${pkg.status} package cannot be submitted`, "INVALID_STATUS");
  if (!pkg.images?.length) throw Errors.unprocessable("Add at least one image before submitting", "MISSING_IMAGES");
  if (!pkg.itinerary?.length) throw Errors.unprocessable("Add an itinerary before submitting", "MISSING_ITINERARY");
  const updated = await TourPackage.findOneAndUpdate(
    { _id: id, agency: agencyId, status: { $in: ["draft", "rejected"] } },
    { $set: { status: "pending_review", submittedAt: new Date(), moderationNote: undefined } },
    { new: true },
  );
  if (!updated) throw Errors.conflict("Package status changed, please retry");
  return updated;
}

export async function archivePackage(agencyId: string, id: string) {
  await getOwnedPackage(agencyId, id);
  return TourPackage.findOneAndUpdate({ _id: id, agency: agencyId }, { $set: { status: "archived" } }, { new: true });
}

export async function searchPublicPackages(q: z.infer<typeof publicPackageQuery>) {
  const filter: Record<string, any> = { status: "published" };
  if (q.q) filter.$text = { $search: q.q };
  if (q.category) filter.category = q.category;
  if (q.destination) {
    const dest = await Destination.findOne({ slug: q.destination }).select("_id");
    if (!dest) return { items: [], total: 0 };
    filter.destination = dest._id;
  }
  if (q.minPrice !== undefined || q.maxPrice !== undefined) {
    filter["pricing.basePrice"] = {
      ...(q.minPrice !== undefined ? { $gte: q.minPrice } : {}),
      ...(q.maxPrice !== undefined ? { $lte: q.maxPrice } : {}),
    };
  }
  if (q.minDays !== undefined || q.maxDays !== undefined) {
    filter.durationDays = {
      ...(q.minDays !== undefined ? { $gte: q.minDays } : {}),
      ...(q.maxDays !== undefined ? { $lte: q.maxDays } : {}),
    };
  }
  const sort: Record<string, 1 | -1> =
    q.sort === "price_asc" ? { "pricing.basePrice": 1 } :
    q.sort === "price_desc" ? { "pricing.basePrice": -1 } :
    q.sort === "rating" ? { ratingAvg: -1, ratingCount: -1 } : { publishedAt: -1 };
  const { skip, limit } = paging(q);
  const [items, total] = await Promise.all([
    TourPackage.find(filter).select("-itinerary -description -cancellationPolicy").sort(sort).skip(skip).limit(limit)
      .populate("destination", "name slug").populate("agency", "name slug logo ratingAvg"),
    TourPackage.countDocuments(filter),
  ]);
  return { items, total };
}
