export const DB_NAME = "torisom_db";

export const ROLES = ["tourist", "agency", "guide", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const USER_STATUS = ["active", "suspended", "pending_deletion"] as const;
export const AGENCY_VERIFICATION = ["pending", "verified", "rejected", "suspended"] as const;
export const MEMBER_ROLES = ["owner", "manager", "staff"] as const;
export type MemberRole = (typeof MEMBER_ROLES)[number];

export const PACKAGE_STATUS = ["draft", "pending_review", "published", "rejected", "archived", "suspended"] as const;
export const PACKAGE_CATEGORIES = [
  "adventure", "beach", "culture", "nature", "religious", "city", "wildlife", "honeymoon", "family", "other",
] as const;
export const DESTINATION_CATEGORIES = [
  "beach", "hill", "forest", "river", "heritage", "historical", "waterfall", "lake",
  "religious", "desert", "park", "village", "nature", "city", "island", "other",
] as const;

export const DEPARTURE_STATUS = ["scheduled", "closed", "cancelled", "completed"] as const;
export const BOOKING_STATUS = ["pending_payment", "confirmed", "cancelled", "expired", "completed"] as const;
export const BOOKING_PAYMENT_STATUS = ["unpaid", "paid", "failed", "refunded", "partially_refunded"] as const;
export const PAYMENT_STATUS = ["pending", "paid", "failed", "cancelled", "refunded", "partially_refunded"] as const;
export const REFUND_STATUS = ["pending", "processing", "processed", "failed"] as const;
