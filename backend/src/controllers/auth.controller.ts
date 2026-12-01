import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import asyncHandler from "../utils/asyncHandler";
import ApiError from "../utils/ApiError";
import ApiResponse from "../utils/ApiResponse";
import uploadOnCloudinary from "../utils/cloudinary";
import User from "../models/user.model";
import * as authService from "../services/auth.service";

const cookieBase = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production" || env.isProd,
  sameSite: "lax" as const,
  domain: env.COOKIE_DOMAIN,
};

export const generateAccessAndRefereshTokens = async (userId: any) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Something went wrong while generating access and refresh tokens");
  }
};

export const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const { fullname, email, username, password, firstName, lastName } = req.body;

  const normalizedEmail = email?.toLowerCase().trim();
  const resolvedFullname = fullname || `${firstName || ""} ${lastName || ""}`.trim();
  let resolvedUsername = (username || normalizedEmail?.split("@")[0] || "").toLowerCase().trim();

    if (!resolvedFullname || !normalizedEmail || !password) {
      throw new ApiError(400, "All required fields (fullname, email, password) must be provided");
    }

    const existingByEmail = await User.findOne({ email: normalizedEmail });
    if (existingByEmail) {
      throw new ApiError(409, "An account with this email already exists");
    }

      if (username) {
        const existingByUsername = await User.findOne({ username: resolvedUsername });
        if (existingByUsername) {
          throw new ApiError(409, "Username is already taken");
        }
      } else {
        const existingByUsername = await User.findOne({ username: resolvedUsername });
        if (existingByUsername) {
          resolvedUsername = `${resolvedUsername}_${Math.random().toString(36).slice(2, 6)}`;
        }
      }

      // Check for images
      const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
      const avatarLocalPath = files?.avatar?.[0]?.path || req.file?.path;

      let coverImageLocalPath: string | null = null;
      if (files && Array.isArray(files.coverImage) && files.coverImage.length > 0) {
        coverImageLocalPath = files.coverImage[0].path;
      }

      let avatarUrl = req.body.avatar?.url || req.body.avatar || "";
      let coverImageUrl = req.body.coverImage?.url || req.body.coverImage || "";

      if (avatarLocalPath) {
        const avatar = await uploadOnCloudinary(avatarLocalPath);
        if (avatar) avatarUrl = avatar.url;
      }

      if (coverImageLocalPath) {
        const coverImage = await uploadOnCloudinary(coverImageLocalPath);
        if (coverImage) coverImageUrl = coverImage.url;
      }

      const allowedRoles = ["tourist", "agency", "guide"];
      const resolvedRole = allowedRoles.includes(req.body.role) ? req.body.role : "tourist";

      const user = await User.create({
        fullname: resolvedFullname,
        avatar: avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(resolvedFullname)}`,
        coverImage: coverImageUrl || "",
        email: email.toLowerCase().trim(),
        password,
        username: resolvedUsername.toLowerCase().trim(),
        role: resolvedRole,
      });

      const createdUser = await User.findById(user._id).select("-password -refreshToken");

      if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user");
      }

      // Also issue tokens and set cookies so frontend is immediately logged in
      const { accessToken, refreshToken } = await generateAccessAndRefereshTokens(user._id);

      res.cookie("accessToken", accessToken, { ...cookieBase, maxAge: env.accessTokenMs, path: "/" });
      res.cookie("access_token", accessToken, { ...cookieBase, maxAge: env.accessTokenMs, path: "/" });
      res.cookie("refreshToken", refreshToken, { ...cookieBase, maxAge: env.refreshTokenMs, path: "/api/v1/auth" });
      res.cookie("refresh_token", refreshToken, { ...cookieBase, maxAge: env.refreshTokenMs, path: "/api/v1/auth" });

      return res.status(201).json(
        new ApiResponse(
          201,
          { user: createdUser, accessToken, refreshToken },
          "User registered successfully"
        )
      );
    });

export const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, username, password } = req.body;

  if (!username && !email) {
    throw new ApiError(400, "Username or email is required");
  }

  const user = await User.findOne({
    $or: [
      ...(username ? [{ username: username.toLowerCase().trim() }] : []),
      ...(email ? [{ email: email.toLowerCase().trim() }] : []),
    ],
  }).select("+password +passwordHash +refreshToken");

  if (!user) {
    throw new ApiError(404, "User does not exist");
  }

  const isPasswordValid = await user.isPasswordCorrect(password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid user credentials");
  }

  const { accessToken, refreshToken } = await generateAccessAndRefereshTokens(user._id);

  const loggedInUser = await User.findById(user._id).select("-password -passwordHash -refreshToken");

  const options = {
    ...cookieBase,
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, { ...options, maxAge: env.accessTokenMs, path: "/" })
    .cookie("access_token", accessToken, { ...options, maxAge: env.accessTokenMs, path: "/" })
    .cookie("refreshToken", refreshToken, { ...options, maxAge: env.refreshTokenMs, path: "/api/v1/auth" })
    .cookie("refresh_token", refreshToken, { ...options, maxAge: env.refreshTokenMs, path: "/api/v1/auth" })
    .json(
      new ApiResponse(
        200,
        {
          user: loggedInUser,
          accessToken,
          refreshToken,
        },
        "User logged in successfully"
      )
    );
});

export const logoutUser = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?._id || req.user?.id;
  if (userId) {
    await User.findByIdAndUpdate(
      userId,
      {
        $unset: {
          refreshToken: 1,
        },
      },
      {
        new: true,
      }
    );
  }

  // Also revoke refresh tokens in authService if present
  const rawRefresh = req.cookies?.refreshToken || req.cookies?.refresh_token || req.body?.refreshToken;
  if (rawRefresh) {
    await authService.logout(rawRefresh).catch(() => { });
  }

  const options = {
    ...cookieBase,
  };

  return res
    .status(200)
    .clearCookie("accessToken", { ...options, path: "/" })
    .clearCookie("access_token", { ...options, path: "/" })
    .clearCookie("refreshToken", { ...options, path: "/api/v1/auth" })
    .clearCookie("refresh_token", { ...options, path: "/api/v1/auth" })
    .json(new ApiResponse(200, {}, "User logged out"));
});

export const refreshAccessToken = asyncHandler(async (req: Request, res: Response) => {
  try {
    const incomingRefreshToken =
      req.cookies?.refreshToken || req.cookies?.refresh_token || req.body?.refreshToken;

    if (!incomingRefreshToken) {
      throw new ApiError(401, "unauthorized request");
    }

    const decodedToken = jwt.verify(
      incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET || env.REFRESH_TOKEN_SECRET
    ) as any;

    const user = await User.findById(decodedToken?._id || decodedToken?.id).select("+refreshToken");

    if (!user) {
      throw new ApiError(401, "Invalid refresh token");
    }

    if (user.refreshToken && incomingRefreshToken !== user.refreshToken) {
      throw new ApiError(401, "Refresh token is expired or used");
    }

    const { accessToken, refreshToken } = await generateAccessAndRefereshTokens(user._id);

    const options = {
      ...cookieBase,
    };

    return res
      .status(200)
      .cookie("accessToken", accessToken, { ...options, maxAge: env.accessTokenMs, path: "/" })
      .cookie("access_token", accessToken, { ...options, maxAge: env.accessTokenMs, path: "/" })
      .cookie("refreshToken", refreshToken, { ...options, maxAge: env.refreshTokenMs, path: "/api/v1/auth" })
      .cookie("refresh_token", refreshToken, { ...options, maxAge: env.refreshTokenMs, path: "/api/v1/auth" })
      .json(
        new ApiResponse(
          200,
          { accessToken, refreshToken },
          "Access token refreshed"
        )
      );
  } catch (error: any) {
    throw new ApiError(401, error?.message || "Invalid refresh token");
  }
});

export const changeCurrentPassword = asyncHandler(async (req: Request, res: Response) => {
  const { oldPassword, newPassword, currentPassword } = req.body;
  const currentPass = oldPassword || currentPassword;

  if (!currentPass || !newPassword) {
    throw new ApiError(400, "Both current and new password are required");
  }

  const userId = req.user?._id || req.user?.id;
  const user = await User.findById(userId).select("+password +passwordHash");

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isPasswordCorrect = await user.isPasswordCorrect(currentPass);

  if (!isPasswordCorrect) {
    throw new ApiError(400, "Invalid old password");
  }

  user.password = newPassword;
  await user.save({ validateBeforeSave: false });

  return res.status(200).json(new ApiResponse(200, {}, "password changed successfully"));
});

export const getCurrentUser = asyncHandler(async (req: Request, res: Response) => {
  return res.status(200).json(new ApiResponse(200, req.user, "current user fetched successfully"));
});

// Backward-compatibility aliases
export const register = registerUser;
export const login = loginUser;
export const refresh = refreshAccessToken;
export const logout = logoutUser;
export const getMe = getCurrentUser;

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  await authService.forgotPassword(req.body.email);
  res.status(200).json(new ApiResponse(200, {}, "If that email exists, a reset link has been sent."));
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  await authService.resetPassword(req.body.token, req.body.password);
  res.status(200).json(new ApiResponse(200, {}, "Password updated. Please sign in again."));
});

export const verifyEmail = asyncHandler(async (req: Request, res: Response) => {
  await authService.verifyEmail(req.body.token);
  res.status(200).json(new ApiResponse(200, { verified: true }, "Email verified successfully"));
});

const authController = {
  generateAccessAndRefereshTokens,
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  changeCurrentPassword,
  getCurrentUser,
  register,
  login,
  refresh,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  verifyEmail,
};

export default authController;
