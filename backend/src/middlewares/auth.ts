import type { RequestHandler } from "express";
import { asyncHandler } from "../utils/http";
import { Errors } from "../utils/errors";
import { verifyAccessToken } from "../utils/tokens";
import { User } from "../models/user.model";
import { Agency } from "../models/agency.model";
import { AgencyMember } from "../models/agencyMember.model";
import type { Role } from "../constants";
import verifyJWT from "./auth.middleware";

export { verifyJWT };

/** Verifies the access token (Bearer header or HttpOnly cookie) and re-checks the user in the DB,
 *  so suspensions and role changes take effect immediately. */
export const authenticate: RequestHandler = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ")
    ? header.slice(7)
    : req.cookies?.accessToken || req.cookies?.access_token;
  if (!token) throw Errors.unauthorized();

  let sub: string | undefined;
  try {
    sub = verifyAccessToken(token).sub;
  } catch {
    throw Errors.unauthorized("Invalid or expired token");
  }
  const user = await User.findById(sub).select("role status email");
  if (!user || user.status !== "active") throw Errors.unauthorized("Account is not active");

  req.user = user;
  (req.user as any).id = user.id;
  (req.user as any)._id = user._id;
  (req.user as any).role = user.role as Role;
  (req.user as any).email = user.email;
  next();
});

export const authorizeRoles =
  (...roles: Role[]): RequestHandler =>
    (req, _res, next) => {
      if (!req.user) return next(Errors.unauthorized());
      if (!roles.includes(req.user.role)) return next(Errors.forbidden());
      next();
    };

/** Resolves the caller's active agency membership. Ownership of individual resources
 *  must still be checked in services (scope every query by req.agency.id). */
export const loadAgency = (opts: { verified?: boolean; manage?: boolean } = {}): RequestHandler =>
  asyncHandler(async (req, _res, next) => {
    if (!req.user) throw Errors.unauthorized();
    const member = await AgencyMember.findOne({ user: req.user.id || req.user._id, status: "active" });
    if (!member) throw Errors.forbidden("You do not belong to an agency", "NO_AGENCY");
    const agency = await Agency.findById(member.agency);
    if (!agency) throw Errors.forbidden("Agency not found", "NO_AGENCY");
    if (opts.verified && agency.verificationStatus !== "verified") {
      throw Errors.forbidden("Your agency is not verified", "AGENCY_NOT_VERIFIED");
    }
    if (opts.manage && member.memberRole === "staff") {
      throw Errors.forbidden("Your agency role does not allow this action", "INSUFFICIENT_AGENCY_ROLE");
    }
    req.agency = { id: agency.id, memberRole: member.memberRole, ownerId: agency.owner.toString() };
    next();
  });

export default verifyJWT;
