import argon2 from "argon2";
import { randomUUID } from "crypto";
import { env } from "../config/env";
import { Errors } from "../utils/errors";
import { isDuplicateKey } from "../utils/mongo";
import { hmacToken, randomToken, sha256, signAccessToken } from "../utils/tokens";
import { sendEmail } from "./email.service";
import { User } from "../models/user.model";
import { RefreshToken } from "../models/refreshToken.model";

const MAX_FAILED_LOGINS = 5;
const LOCK_MS = 15 * 60_000;

export interface SessionMeta { ip?: string; userAgent?: string }
export interface Tokens { accessToken: string; refreshToken: string }

export const hashPassword = (password: string) => argon2.hash(password, { type: argon2.argon2id });

async function issueTokens(user: { id: string; role: any }, meta: SessionMeta, family?: string): Promise<Tokens> {
  const raw = randomToken(48);
  await RefreshToken.create({
    user: user.id,
    tokenHash: hmacToken(raw),
    family: family ?? randomUUID(),
    expiresAt: new Date(Date.now() + env.refreshTokenMs),
    ip: meta.ip,
    userAgent: meta.userAgent,
  });
  return { accessToken: signAccessToken({ id: user.id, role: user.role }), refreshToken: raw };
}

export async function revokeAllSessions(userId: string) {
  await RefreshToken.updateMany({ user: userId, revokedAt: { $exists: false } }, { $set: { revokedAt: new Date() } });
}

async function sendVerification(user: { id: string; email: string; firstName: string }) {
  const token = randomToken();
  await User.updateOne({ _id: user.id }, { $set: { emailVerifyTokenHash: sha256(token), emailVerifyExpires: new Date(Date.now() + 24 * 3_600_000) } });
  await sendEmail({
    to: user.email,
    subject: "Verify your Torisom email",
    text: `Hi ${user.firstName}, verify your email: ${env.CLIENT_URL}/verify-email?token=${token}`,
  });
}

export async function register(input: { firstName: string; lastName: string; email: string; password: string; phone?: string }, meta: SessionMeta) {
  let user;
  try {
    user = await User.create({
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone,
      passwordHash: await hashPassword(input.password),
      role: "tourist", // never taken from the client
    });
  } catch (e) {
    if (isDuplicateKey(e)) throw Errors.conflict("This email is already registered", "EMAIL_TAKEN");
    throw e;
  }
  await sendVerification(user);
  return { user, tokens: await issueTokens(user, meta) };
}

export async function login(input: { email: string; password: string }, meta: SessionMeta) {
  const user = await User.findOne({ email: input.email }).select("+passwordHash +failedLoginCount +lockUntil");
  const invalid = Errors.unauthorized("Invalid email or password");
  if (!user) {
    await argon2.hash(input.password).catch(() => undefined); // keep timing similar for unknown emails
    throw invalid;
  }
  if (user.lockUntil && user.lockUntil > new Date()) {
    throw Errors.tooMany("Account temporarily locked after too many failed attempts. Try again later.");
  }
  const valid = await argon2.verify(user.passwordHash, input.password);
  if (!valid) {
    const failed = (user.failedLoginCount ?? 0) + 1;
    user.failedLoginCount = failed >= MAX_FAILED_LOGINS ? 0 : failed;
    if (failed >= MAX_FAILED_LOGINS) user.lockUntil = new Date(Date.now() + LOCK_MS);
    await user.save();
    throw invalid;
  }
  if (user.status !== "active") throw Errors.forbidden("This account is not active", "ACCOUNT_INACTIVE");
  if (user.failedLoginCount || user.lockUntil) {
    user.failedLoginCount = 0;
    user.lockUntil = undefined;
    await user.save();
  }
  return { user, tokens: await issueTokens(user, meta) };
}

/** Rotating refresh tokens with reuse detection: presenting a revoked token revokes the whole family. */
export async function refresh(rawToken: string, meta: SessionMeta) {
  const doc = await RefreshToken.findOne({ tokenHash: hmacToken(rawToken) });
  if (!doc) throw Errors.unauthorized("Invalid refresh token");
  if (doc.revokedAt) {
    await RefreshToken.updateMany({ family: doc.family, revokedAt: { $exists: false } }, { $set: { revokedAt: new Date() } });
    throw Errors.unauthorized("Refresh token reuse detected. Please sign in again.");
  }
  if (doc.expiresAt < new Date()) throw Errors.unauthorized("Refresh token expired");

  // atomic rotate: only one concurrent request can revoke this token
  const rotated = await RefreshToken.findOneAndUpdate({ _id: doc._id, revokedAt: { $exists: false } }, { $set: { revokedAt: new Date() } });
  if (!rotated) throw Errors.unauthorized("Invalid refresh token");

  const user = await User.findById(doc.user);
  if (!user || user.status !== "active") throw Errors.unauthorized("Account is not active");
  return { user, tokens: await issueTokens(user, meta, doc.family) };
}

export async function logout(rawToken?: string) {
  if (!rawToken) return;
  await RefreshToken.updateOne({ tokenHash: hmacToken(rawToken), revokedAt: { $exists: false } }, { $set: { revokedAt: new Date() } });
}

export async function forgotPassword(email: string) {
  const user = await User.findOne({ email, status: "active" });
  if (!user) return; // never reveal whether an email exists
  const token = randomToken();
  user.resetTokenHash = sha256(token);
  user.resetExpires = new Date(Date.now() + 60 * 60_000);
  await user.save();
  await sendEmail({
    to: user.email,
    subject: "Reset your Torisom password",
    text: `Reset your password (valid for 1 hour): ${env.CLIENT_URL}/reset-password?token=${token}`,
  });
}

export async function resetPassword(token: string, password: string) {
  const user = await User.findOne({ resetTokenHash: sha256(token), resetExpires: { $gt: new Date() } }).select("+resetTokenHash +resetExpires");
  if (!user) throw Errors.badRequest("Reset token is invalid or has expired", undefined, "INVALID_TOKEN");
  user.passwordHash = await hashPassword(password);
  user.resetTokenHash = undefined;
  user.resetExpires = undefined;
  await user.save();
  await revokeAllSessions(user.id);
}

export async function verifyEmail(token: string) {
  const user = await User.findOne({ emailVerifyTokenHash: sha256(token), emailVerifyExpires: { $gt: new Date() } }).select("+emailVerifyTokenHash +emailVerifyExpires");
  if (!user) throw Errors.badRequest("Verification token is invalid or has expired", undefined, "INVALID_TOKEN");
  user.emailVerified = true;
  user.emailVerifyTokenHash = undefined;
  user.emailVerifyExpires = undefined;
  await user.save();
}
