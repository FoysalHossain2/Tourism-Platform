import { z } from "zod";
import { BOOKING_STATUS } from "../constants";
import { objectId, paginationQuery } from "../utils/http";

const traveler = z.object({
  fullName: z.string().trim().min(2).max(120),
  age: z.number().int().min(0).max(120),
  gender: z.enum(["male", "female", "other"]).optional(),
  nationality: z.string().trim().max(60).optional(),
  passportNumber: z.string().trim().max(30).optional(),
});

// price, status, paymentStatus, agency are intentionally NOT accepted from the client
export const createBookingSchema = z.object({
  departureId: objectId,
  travelers: z.array(traveler).min(1).max(20),
  contact: z.object({ email: z.string().email(), phone: z.string().trim().min(6).max(20) }),
  notes: z.string().trim().max(1000).optional(),
});
export const idempotencyHeader = z.string().min(8).max(128).regex(/^[A-Za-z0-9_\-:.]+$/);
export const cancelSchema = z.object({ reason: z.string().trim().min(3).max(500).default("Cancelled by user") });
export const bookingListQuery = paginationQuery.extend({ status: z.enum(BOOKING_STATUS).optional() });
export const agencyStatusSchema = z.object({
  status: z.enum(["completed", "cancelled"]),
  reason: z.string().trim().min(3).max(500).optional(),
});
