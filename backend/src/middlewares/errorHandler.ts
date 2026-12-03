import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import mongoose from "mongoose";
import multer from "multer";
import { AppError } from "../utils/errors";
import ApiError from "../utils/ApiError";
import { logger } from "../utils/logger";

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({
    statusCode: 404,
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
    error: { code: "ROUTE_NOT_FOUND", message: `Route ${req.method} ${req.originalUrl} not found` },
  });
};

const send = (res: any, status: number, code: string, message: string, details: unknown[] = []) =>
res.status(status).json({ success: false, statusCode: status, message, error: { code, message, details } });

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  // ApiError handler
  if (err instanceof ApiError || err?.statusCode) {
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
      statusCode,
      success: false,
      message: err.message || "Something went wrong",
      errors: err.errors || [],
      data: err.data || null,
    });
  }

  if (err instanceof ZodError) {
    return send(
      res, 400, "VALIDATION_ERROR", "Request validation failed",
      err.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
    );
  }
  if (err instanceof multer.MulterError) {
    const status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    return send(res, status, "UPLOAD_ERROR", err.message);
  }
  if (err instanceof AppError) {
    return send(res, err.status, err.code, err.message, Array.isArray(err.details) ? err.details : []);
  }
  if (err?.code === 11000) {
    const fields = Object.keys(err.keyPattern ?? {});
    return send(res, 409, "DUPLICATE_KEY", "A record with the same unique value already exists", fields.map((f) => ({ path: f })));
  }
  if (err instanceof mongoose.Error.CastError) return send(res, 400, "INVALID_ID", `Invalid value for ${err.path}`);
  if (err instanceof mongoose.Error.ValidationError) {
    return send(res, 400, "VALIDATION_ERROR", "Request validation failed",
      Object.values(err.errors).map((e) => ({ path: e.path, message: e.message })));
  }
  if (err?.type === "entity.parse.failed") return send(res, 400, "INVALID_JSON", "Malformed JSON body");
  if (err?.type === "entity.too.large") return send(res, 413, "PAYLOAD_TOO_LARGE", "Request body too large");

  (req as any).log?.error({ err }, "Unhandled error") ?? logger.error({ err }, "Unhandled error");
  return send(res, 500, "INTERNAL_ERROR", "Something went wrong");
};

export default errorHandler;
