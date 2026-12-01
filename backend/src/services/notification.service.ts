import type { Types } from "mongoose";
import { Notification } from "../models/notification.model";
import { Agency } from "../models/agency.model";
import { logger } from "../utils/logger";

export async function notify(
  user: string | Types.ObjectId,
  type: string,
  title: string,
  message: string,
  metadata?: Record<string, unknown>,
) {
  try {
    await Notification.create({ user, type, title, message, metadata });
  } catch (err) {
    logger.error({ err }, "Failed to create notification"); // notifications must never break core flows
  }
}

export async function notifyAgencyOwner(agencyId: string | Types.ObjectId, type: string, title: string, message: string, metadata?: Record<string, unknown>) {
  const agency = await Agency.findById(agencyId).select("owner");
  if (agency) await notify(agency.owner, type, title, message, metadata);
}
