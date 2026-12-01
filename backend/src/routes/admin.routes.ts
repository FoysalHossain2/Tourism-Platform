import { Router } from "express";
import { z } from "zod";
import { authenticate, authorizeRoles } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { idParams, paginationQuery } from "../utils/http";
import { destinationBody, destinationListQuery, destinationUpdate } from "../services/destinations.service";
import * as adminController from "../controllers/admin.controller";

const router = Router();
const admin = [authenticate, authorizeRoles("admin")] as const;

router.get("/admin/dashboard", ...admin, adminController.getDashboard);

// ---------- Users ----------
router.get("/admin/users", ...admin, validate({ query: adminController.userListQuery }), adminController.getUsers);
router.patch("/admin/users/:id/status", ...admin, validate({ params: idParams, body: z.object({ status: z.enum(["active", "suspended"]) }) }), adminController.updateUserStatus);

// ---------- Agencies ----------
router.get("/admin/agencies", ...admin, validate({ query: adminController.agencyListQuery }), adminController.getAgencies);
router.patch("/admin/agencies/:id/verify", ...admin, validate({ params: idParams, body: z.object({ status: z.enum(["verified", "rejected", "suspended"]), note: z.string().trim().max(1000).optional() }) }), adminController.verifyAgency);

// ---------- Packages ----------
router.get("/admin/packages/pending", ...admin, validate({ query: paginationQuery }), adminController.getPendingPackages);
router.patch("/admin/packages/:id/moderate", ...admin, validate({ params: idParams, body: z.object({ decision: z.enum(["approve", "reject"]), note: z.string().trim().max(1000).optional() }).refine((v) => v.decision === "approve" || !!v.note, { message: "A note is required when rejecting", path: ["note"] }) }), adminController.moderatePackage);

// ---------- Bookings / reviews / audit ----------
router.get("/admin/bookings", ...admin, validate({ query: adminController.bookingListQuery }), adminController.getBookings);
router.patch("/admin/reviews/:id/moderate", ...admin, validate({ params: idParams, body: z.object({ moderationStatus: z.enum(["approved", "hidden"]) }) }), adminController.moderateReview);
router.get("/admin/audit-logs", ...admin, validate({ query: paginationQuery.extend({ resourceType: z.string().max(40).optional() }) }), adminController.getAuditLogs);

// ---------- Destinations CRUD ----------
router.get("/admin/destinations", ...admin, validate({ query: destinationListQuery }), adminController.getDestinations);
router.post("/admin/destinations", ...admin, validate({ body: destinationBody }), adminController.createDestinationHandler);
router.patch("/admin/destinations/:id", ...admin, validate({ params: idParams, body: destinationUpdate }), adminController.updateDestinationHandler);
router.delete("/admin/destinations/:id", ...admin, validate({ params: idParams }), adminController.deleteDestinationHandler);

export default router;
