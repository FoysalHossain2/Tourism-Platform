import { Router } from "express";
import verifyJWT from "../middlewares/auth.middleware";
import upload from "../middlewares/multer.middleware";
import { authLimiter, sensitiveLimiter } from "../middlewares/security";
import {
registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  changeCurrentPassword,
  getCurrentUser,
  forgotPassword,
  resetPassword,
  verifyEmail,
} from "../controllers/auth.controller";

const router = Router();

const uploadFields = upload.fields([
  {
    name: "avatar",
    maxCount: 1,
  },
  {
    name: "coverImage",
    maxCount: 1,
  },
]);

// Chai aur Code routes
router.route("/register").post(authLimiter, uploadFields, registerUser);
router.route("/login").post(authLimiter, loginUser);
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/refresh-token").post(authLimiter, refreshAccessToken);
router.route("/change-password").post(verifyJWT, changeCurrentPassword);
router.route("/current-user").get(verifyJWT, getCurrentUser);

// Prefixed routes for API compatibility (/api/v1/auth/...)
router.route("/auth/register").post(authLimiter, uploadFields, registerUser);
router.route("/auth/login").post(authLimiter, loginUser);
router.route("/auth/logout").post(verifyJWT, logoutUser);
router.route("/auth/refresh").post(authLimiter, refreshAccessToken);
router.route("/auth/me").get(verifyJWT, getCurrentUser);
router.route("/auth/forgot-password").post(sensitiveLimiter, forgotPassword);
router.route("/auth/reset-password").post(sensitiveLimiter, resetPassword);
router.route("/auth/verify-email").post(sensitiveLimiter, verifyEmail);

export default router;
