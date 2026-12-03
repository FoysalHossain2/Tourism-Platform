import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import mongoose from "mongoose";
import { randomUUID } from "crypto";
import pinoHttp from "pino-http";
import { env } from "./config/env";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler";
import { csrfGuard, globalLimiter } from "./middlewares/security";
import { webhookHandler } from "./controllers/payments.controller";
import apiRouter from "./routes";
import { logger } from "./utils/logger";

const app = express();

app.set("trust proxy", env.TRUST_PROXY);
app.disable("x-powered-by");

app.use(
  pinoHttp({
    logger,
    genReqId: (req, res) => {
      const id = (req.headers["x-request-id"] as string) || randomUUID();
      res.setHeader("x-request-id", id);
      return id;
    },
    autoLogging: { ignore: (req) => req.url?.startsWith("/health") ?? false },
  }),
);

app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Idempotency-Key", "X-Request-Id"],
  }),
);

// Serve static assets from public folder
app.use("/temp", (_req, res, next) => {
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  next();
});
app.use(express.static("public"));

// Health checks (before rate limiting so orchestrators are never throttled)
app.get("/health/live", (_req, res) => res.json({ status: "ok" }));
app.get("/health/ready", async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) throw new Error("mongo not connected");
    await mongoose.connection.db!.admin().ping();
    res.json({ status: "ready", checks: { mongo: "up" } });
  } catch {
    res.status(503).json({ status: "unavailable", checks: { mongo: "down" } });
  }
});

app.use(globalLimiter);

// Payment webhook needs the RAW body for signature verification, so it is mounted before express.json()
app.post("/api/v1/payments/webhooks/:provider", express.raw({ type: "*/*", limit: "1mb" }), webhookHandler);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());
app.use(csrfGuard);
app.use("/api/v1", apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export function createApp() {
  return app;
}

export { app };
export default app;
