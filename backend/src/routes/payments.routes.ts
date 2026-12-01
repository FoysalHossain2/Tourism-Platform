import { Router } from "express";
import { z } from "zod";
import { authenticate, authorizeRoles } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { idParams, objectId } from "../utils/http";
import * as paymentsController from "../controllers/payments.controller";

export { webhookHandler } from "../controllers/payments.controller";

const router = Router();

const refundSchema = z.object({ amount: z.number().int().positive().optional(), reason: z.string().trim().min(3).max(500) });

router.post("/payments/checkout", authenticate, authorizeRoles("tourist"), validate({ body: z.object({ bookingId: objectId }) }), paymentsController.startCheckout);
router.get("/payments/:id", authenticate, validate({ params: idParams }), paymentsController.getPaymentById);
router.post("/payments/:id/refund", authenticate, authorizeRoles("agency", "admin"), validate({ params: idParams, body: refundSchema }), paymentsController.createRefund);

export default router;
