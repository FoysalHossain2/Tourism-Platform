import type { Request } from "express";
import { AuditLog } from "../models/auditLog.model";
import { logger } from "../utils/logger";

export async function audit(
  req: Request,
  action: string,
  resourceType: string,
  resourceId: string,
  before?: unknown,
  after?: unknown,
) {
  try {
    await AuditLog.create({
      actor: req.user!.id,
      actorRole: req.user!.role,
      action,
      resourceType,
      resourceId,
      before,
      after,
      request: { ip: req.ip, userAgent: req.headers["user-agent"], requestId: String((req as any).id ?? "") },
    });
  } catch (err) {
    logger.error({ err }, "Failed to write audit log");
  }
}
