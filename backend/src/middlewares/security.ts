import type { RequestHandler } from "express";
import rateLimit from "express-rate-limit";
import { env } from "../config/env";
import { Errors } from "../utils/errors";

const limiter = (windowMs: number, limit: number) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (_req, _res, next) => next(Errors.tooMany()),
  });

// In-memory counters (per instance). Move to a shared store when running several instances.
export const globalLimiter = limiter(15 * 60_000, 600);
export const authLimiter = limiter(15 * 60_000, 30);
export const sensitiveLimiter = limiter(60 * 60_000, 10); // forgot/reset password, verify email

/** Cookie-auth CSRF defence: unsafe requests carrying cookies must come from CLIENT_URL (SameSite=Lax is the first layer). */
export const csrfGuard: RequestHandler = (req, _res, next) => {
  const safe = ["GET", "HEAD", "OPTIONS"].includes(req.method);
  const usesBearer = req.headers.authorization?.startsWith("Bearer ");
  if (safe || usesBearer || !req.headers.cookie) return next();
  const origin = req.headers.origin;
  if (origin && origin !== new URL(env.CLIENT_URL).origin) return next(Errors.forbidden("Cross-site request blocked", "CSRF_BLOCKED"));
  next();
};
