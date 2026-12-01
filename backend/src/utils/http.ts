import type { NextFunction, Request, RequestHandler, Response } from "express";
import { z } from "zod";

export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler =>
  (req, res, next) => {
    fn(req, res, next).catch(next);
  };

export const ok = (res: Response, data: unknown, meta?: unknown) =>
  res.status(200).json({ success: true, data, ...(meta ? { meta } : {}) });
export const created = (res: Response, data: unknown) => res.status(201).json({ success: true, data });
export const noContent = (res: Response) => res.status(204).send();

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");
export const idParams = z.object({ id: objectId });

export const paginationQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});
type Page = { page: number; limit: number };
export const paging = (q: Page) => ({ skip: (q.page - 1) * q.limit, limit: q.limit });
export const pageMeta = (q: Page, total: number) => ({
  page: q.page,
  limit: q.limit,
  total,
  totalPages: Math.ceil(total / q.limit),
});

export const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
