import type { Request, Response } from "express";
import { asyncHandler, ok, pageMeta, paging, paginationQuery } from "../utils/http";
import { Errors } from "../utils/errors";
import { Notification } from "../models/notification.model";

export const getMyNotifications = asyncHandler(async (req: Request, res: Response) => {
  const q = req.query as unknown as { page: number; limit: number; unread?: string };
  const filter: Record<string, unknown> = { user: req.user!.id };
  if (q.unread === "true") filter.readAt = { $exists: false };
  const { skip, limit } = paging(q);
  const [items, total, unreadCount] = await Promise.all([
    Notification.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Notification.countDocuments(filter),
    Notification.countDocuments({ user: req.user!.id, readAt: { $exists: false } }),
  ]);
  ok(res, items, { ...pageMeta(q, total), unreadCount });
});

export const markAllAsRead = asyncHandler(async (req: Request, res: Response) => {
  const r = await Notification.updateMany({ user: req.user!.id, readAt: { $exists: false } }, { $set: { readAt: new Date() } });
  ok(res, { updated: r.modifiedCount });
});

export const markAsRead = asyncHandler(async (req: Request, res: Response) => {
  const n = await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user!.id }, { $set: { readAt: new Date() } }, { new: true });
  if (!n) throw Errors.notFound("Notification not found");
  ok(res, { notification: n });
});

export default { getMyNotifications, markAllAsRead, markAsRead };

