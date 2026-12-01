import { randomBytes } from "crypto";
import type { Model } from "mongoose";

export function slugify(input: string): string {
  const s = input
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || "item";
}

/** Best-effort unique slug. The unique DB index remains the real guarantee. */
export async function uniqueSlug(model: Model<any>, base: string): Promise<string> {
  const root = slugify(base);
  let slug = root;
  for (let i = 0; i < 5 && (await model.exists({ slug })); i++) {
    slug = `${root}-${randomBytes(2).toString("hex")}`;
  }
  return slug;
}
