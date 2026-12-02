import "dotenv/config";
import { z } from "zod";
import { durationToMs } from "../utils/duration";

const bool = (def: boolean) =>
  z.enum(["true", "false"]).default(def ? "true" : "false").transform((v) => v === "true");

const schema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().int().default(5000),
    CLIENT_URL: z.string().url().default("http://localhost:3000"),
    API_BASE_URL: z.string().url().default("http://localhost:5000/api/v1"),
    TRUST_PROXY: z.coerce.number().int().min(0).default(0),
    MONGO_URI: z.string().min(1),

    ACCESS_TOKEN_SECRET: z.string().min(32, "must be at least 32 characters"),
    REFRESH_TOKEN_SECRET: z.string().min(32, "must be at least 32 characters"),
    ACCESS_TOKEN_EXPIRES_IN: z.string().default("15m"),
    REFRESH_TOKEN_EXPIRES_IN: z.string().default("7d"),
    COOKIE_DOMAIN: z.string().optional(),

    PAYMENT_PROVIDER: z.string().default("mock"),
    PAYMENT_SECRET_KEY: z.string().optional(),
    PAYMENT_WEBHOOK_SECRET: z.string().min(16, "must be at least 16 characters"),
    BOOKING_HOLD_MINUTES: z.coerce.number().int().min(1).max(120).default(15),

    ENABLE_JOBS: bool(true),

    ADMIN_EMAIL: z.preprocess((val) => (val === "" ? undefined : val), z.string().email().optional()),
    ADMIN_PASSWORD: z.preprocess((val) => (val === "" ? undefined : val), z.string().min(12).optional()),

    // Optional integrations (not wired yet)
    GEOAPIFY_API_KEY: z.string().optional(),
    CLOUDINARY_CLOUD_NAME: z.string().optional(),
    CLOUDINARY_API_KEY: z.string().optional(),
    CLOUDINARY_API_SECRET: z.string().optional(),
    SMTP_HOST: z.string().optional(),
    SMTP_PORT: z.string().optional(),
    SMTP_USER: z.string().optional(),
    SMTP_PASSWORD: z.string().optional(),
    EMAIL_FROM: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    if (v.NODE_ENV === "production") {
      if (v.ACCESS_TOKEN_SECRET.startsWith("replace_with") || v.REFRESH_TOKEN_SECRET.startsWith("replace_with")) {
        ctx.addIssue({ code: "custom", message: "Replace placeholder token secrets before running in production" });
      }
      if (v.PAYMENT_PROVIDER === "mock") {
        ctx.addIssue({ code: "custom", path: ["PAYMENT_PROVIDER"], message: "The mock provider is not allowed in production" });
      }
    }
  });

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  console.error("Invalid environment configuration:");
  for (const issue of parsed.error.issues) console.error(` - ${issue.path.join(".") || "(root)"}: ${issue.message}`);
  process.exit(1);
}

const e = parsed.data;
export const env = {
  ...e,
  isProd: e.NODE_ENV === "production",
  accessTokenMs: durationToMs(e.ACCESS_TOKEN_EXPIRES_IN),
  refreshTokenMs: durationToMs(e.REFRESH_TOKEN_EXPIRES_IN),
};
