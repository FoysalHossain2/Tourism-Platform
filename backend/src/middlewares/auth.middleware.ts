import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError";
import asyncHandler from "../utils/asyncHandler";
import User from "../models/user.model";
import { env } from "../config/env";
import type { Role } from "../constants";

export const verifyJWT = asyncHandler(async (req, _, next) => {
  try {
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(401, "Unauthorized request");
    }

    const decodedToken = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET || env.ACCESS_TOKEN_SECRET
    ) as any;

    const user = await User.findById(decodedToken?._id || decodedToken?.id).select(
      "-password -refreshToken"
    );

    if (!user) {
      throw new ApiError(401, "Invalid Access Token");
    }

    // Set req.user with both _id and id for compatibility
    req.user = user;
    (req.user as any).id = user._id.toString();
    (req.user as any)._id = user._id;
    (req.user as any).role = user.role as Role;
    (req.user as any).email = user.email;

    next();
  } catch (error: any) {
    throw new ApiError(401, error?.message || "Invalid access token");
  }
});

export default verifyJWT;
