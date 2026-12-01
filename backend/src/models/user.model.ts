import { Schema, model } from "mongoose";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { ROLES, USER_STATUS } from "../constants";
import { env } from "../config/env";

export interface IUserMethods {
  isPasswordCorrect(password: string): Promise<boolean>;
  generateAccessToken(): string;
  generateRefreshToken(): string;
}

const userSchema = new Schema(
  {
    fullname: { type: String, trim: true, index: true },
    firstName: { type: String, trim: true, maxlength: 80 },
    lastName: { type: String, trim: true, maxlength: 80 },
    username: {
      type: String,
      lowercase: true,
      trim: true,
      unique: true,
      sparse: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      select: false
    },
    passwordHash: {
      type: String,
      select: false
    },
    phone: {
      type: String,
      trim: true
    },
    role: {
      type: String,
      enum: ROLES,
      default: "tourist",
      required: true
    },
    avatar: { type: Schema.Types.Mixed, default: "" }, // can be string URL or { url, publicId }
    coverImage: { type: String, default: "" },
    refreshToken: { type: String, select: false },
    status: { type: String, enum: USER_STATUS, default: "active", required: true },
    emailVerified: { type: Boolean, default: false },
    emailVerifyTokenHash: { type: String, select: false },
    emailVerifyExpires: { type: Date, select: false },
    resetTokenHash: { type: String, select: false },
    resetExpires: { type: Date, select: false },
    failedLoginCount: { type: Number, default: 0, select: false },
    lockUntil: { type: Date, select: false },
    deletionRequestedAt: Date,
  },
  { timestamps: true }
);

userSchema.index({ role: 1, status: 1 });

// Pre-save hook: Hash password and synchronize fullname / firstName / lastName
userSchema.pre("save", async function () {
  // Sync fullname and firstName/lastName
  if (this.fullname && (!this.firstName || !this.lastName)) {
    const parts = this.fullname.trim().split(/\s+/);
    this.firstName = this.firstName || parts[0] || "User";
    this.lastName = this.lastName || (parts.length > 1 ? parts.slice(1).join(" ") : ".");
  } else if (!this.fullname && (this.firstName || this.lastName)) {
    this.fullname = `${this.firstName || ""} ${this.lastName || ""}`.trim();
  }

  // Hash password if modified
  if (this.isModified("password") && this.password) {
    const hashed = await argon2.hash(this.password);
    this.password = hashed;
    this.passwordHash = hashed;
  } else if (this.isModified("passwordHash") && this.passwordHash) {
    this.password = this.passwordHash;
  }
});

// Method to verify password
userSchema.methods.isPasswordCorrect = async function (password: string): Promise<boolean> {
  const hash = this.password || this.passwordHash;
  if (!hash) return false;
  try {
    return await argon2.verify(hash, password);
  } catch {
    return false;
  }
};

// Method to generate access token
userSchema.methods.generateAccessToken = function (): string {
  const secret = process.env.ACCESS_TOKEN_SECRET || env.ACCESS_TOKEN_SECRET;
  const expiresIn = (process.env.ACCESS_TOKEN_EXPIRES_IN || env.ACCESS_TOKEN_EXPIRES_IN || "15m") as any;

  return jwt.sign(
    {
      _id: this._id,
      id: this._id.toString(),
      email: this.email,
      username: this.username || "",
      fullname: this.fullname || `${this.firstName || ""} ${this.lastName || ""}`.trim(),
      role: this.role,
    },
    secret,
    { expiresIn }
  );
};

// Method to generate refresh token
userSchema.methods.generateRefreshToken = function (): string {
  const secret = process.env.REFRESH_TOKEN_SECRET || env.REFRESH_TOKEN_SECRET;
  const expiresIn = (process.env.REFRESH_TOKEN_EXPIRES_IN || env.REFRESH_TOKEN_EXPIRES_IN || "7d") as any;

  return jwt.sign(
    {
      _id: this._id,
      id: this._id.toString(),
    },
    secret,
    { expiresIn }
  );
};

userSchema.set("toJSON", {
  transform: (_doc, ret: Record<string, unknown>) => {
    delete ret.password;
    delete ret.passwordHash;
    delete ret.refreshToken;
    delete ret.emailVerifyTokenHash;
    delete ret.emailVerifyExpires;
    delete ret.resetTokenHash;
    delete ret.resetExpires;
    delete ret.failedLoginCount;
    delete ret.lockUntil;
    delete ret.__v;
    return ret;
  },
});

export const User = model<any, any>("User", userSchema);
export default User;
