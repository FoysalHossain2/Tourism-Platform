import { Router } from "express";
import { z } from "zod";
import { authenticate, authorizeRoles } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { idParams, objectId, paginationQuery } from "../utils/http";
import * as reviewsController from "../controllers/reviews.controller";

const router = Router();

const createSchema = z.object({ bookingId: objectId, rating: z.number().int().min(1).max(5), comment: z.string().trim().max(3000).default("") });
const updateSchema = z.object({ rating: z.number().int().min(1).max(5).optional(), comment: z.string().trim().max(3000).optional() });

// Verified-trip reviews only: the booking must belong to the caller and the trip must be over
router.post("/reviews", authenticate, authorizeRoles("tourist"), validate({ body: createSchema }), reviewsController.createReview);
router.get("/packages/:id/reviews", validate({ params: idParams, query: paginationQuery }), reviewsController.getPackageReviews);
router.patch("/reviews/:id", authenticate, authorizeRoles("tourist"), validate({ params: idParams, body: updateSchema }), reviewsController.updateReview);
router.delete("/reviews/:id", authenticate, authorizeRoles("tourist", "admin"), validate({ params: idParams }), reviewsController.deleteReview);

export default router;
