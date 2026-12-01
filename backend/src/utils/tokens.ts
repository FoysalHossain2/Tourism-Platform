import crypto from "crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import type { Role } from "../constants";

export const randomToken = (bytes = 32) => crypto.randomBytes(bytes).toString("base64url");
export const sha256 = (v: string) => crypto.createHash("sha256").update(v).digest("hex");
/** Keyed hash for refresh tokens: a DB leak alone is not enough to forge lookups. */
export const hmacToken = (v: string) => crypto.createHmac("sha256", env.REFRESH_TOKEN_SECRET).update(v).digest("hex");

export const signAccessToken = (user: { id: string; role: Role }) =>
  jwt.sign({ role: user.role }, env.ACCESS_TOKEN_SECRET, {
    subject: user.id,
    issuer: "torisom",
    expiresIn: Math.floor(env.accessTokenMs / 1000),
  });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.ACCESS_TOKEN_SECRET, { issuer: "torisom" }) as jwt.JwtPayload;
