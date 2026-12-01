import { Router } from "express";
import { authenticate, authorizeRoles, loadAgency } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { idParams } from "../utils/http";
import { agencyStatusSchema, bookingListQuery, cancelSchema, createBookingSchema } from "../schemas/bookings.schemas";
import * as bookingsController from "../controllers/bookings.controller";

const router = Router();

router.post("/bookings", authenticate, authorizeRoles("tourist"), validate({ body: createBookingSchema }), bookingsController.createBooking);
router.get("/bookings/me", authenticate, validate({ query: bookingListQuery }), bookingsController.getMyBookings);
router.get("/bookings/:id", authenticate, validate({ params: idParams }), bookingsController.getBookingById);
router.get("/bookings/:id/refunds", authenticate, validate({ params: idParams }), bookingsController.getBookingRefunds);
router.post("/bookings/:id/cancel", authenticate, authorizeRoles("tourist"), validate({ params: idParams, body: cancelSchema }), bookingsController.cancelBooking);

// ---------- Agency operations ----------
const agencyGuard = [authenticate, authorizeRoles("agency")] as const;

router.get("/agency/bookings", ...agencyGuard, loadAgency(), validate({ query: bookingListQuery }), bookingsController.getAgencyBookings);
router.patch("/agency/bookings/:id/status", ...agencyGuard, loadAgency({ manage: true }), validate({ params: idParams, body: agencyStatusSchema }), bookingsController.updateAgencyBookingStatus);

export default router;
