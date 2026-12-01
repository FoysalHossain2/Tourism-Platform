import { Router } from "express";
import { z } from "zod";
import { authenticate, authorizeRoles, loadAgency } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { idParams, objectId } from "../utils/http";
import * as guidesController from "../controllers/guides.controller";

const router = Router();
const guideGuard = [authenticate, authorizeRoles("guide")] as const;
const agencyGuard = [authenticate, authorizeRoles("agency")] as const;

const updateGuideSchema = z.object({
  bio: z.string().max(3000).optional(),
  languages: z.array(z.string().max(40)).max(15).optional(),
  expertise: z.array(z.string().max(60)).max(20).optional(),
  experienceYears: z.number().int().min(0).max(70).optional(),
});

const assignSchema = z.object({ guideId: objectId, departureId: objectId, notes: z.string().max(2000).optional() });

router.get("/guides/me", ...guideGuard, guidesController.getMyProfile);
router.patch("/guides/me", ...guideGuard, validate({ body: updateGuideSchema }), guidesController.updateMyProfile);
router.get("/guides/me/assignments", ...guideGuard, guidesController.getMyAssignments);
router.get("/guides/me/assignments/:id", ...guideGuard, validate({ params: idParams }), guidesController.getMyAssignmentById);
router.patch("/guides/me/assignments/:id", ...guideGuard, validate({ params: idParams, body: z.object({ guideNotes: z.string().max(2000) }) }), guidesController.updateAssignmentNotes);

// ---------- Agency assigns guides ----------
router.post("/agency/guide-assignments", ...agencyGuard, loadAgency({ manage: true, verified: true }), validate({ body: assignSchema }), guidesController.assignGuide);
router.delete("/agency/guide-assignments/:id", ...agencyGuard, loadAgency({ manage: true }), validate({ params: idParams }), guidesController.removeGuideAssignment);

export default router;
