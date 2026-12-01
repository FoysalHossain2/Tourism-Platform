import { Router } from "express";
import { z } from "zod";
import { authenticate, authorizeRoles, loadAgency } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { idParams, objectId } from "../utils/http";
import * as departuresController from "../controllers/departures.controller";

const router = Router();
const agencyGuard = [authenticate, authorizeRoles("agency")] as const;

const createSchema = z.object({
  packageId: objectId,
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  totalSeats: z.number().int().min(1).max(1000),
  pricePerPerson: z.number().int().positive(), // minor units
  currency: z.string().length(3).toUpperCase().default("BDT"),
}).refine((v) => v.endDate >= v.startDate, { message: "endDate must be on or after startDate", path: ["endDate"] })
  .refine((v) => v.startDate > new Date(), { message: "startDate must be in the future", path: ["startDate"] });

const updateSchema = z.object({
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  totalSeats: z.number().int().min(1).max(1000).optional(),
  pricePerPerson: z.number().int().positive().optional(),
  status: z.enum(["scheduled", "closed", "cancelled"]).optional(),
});

router.post("/agency/departures", ...agencyGuard, loadAgency({ manage: true, verified: true }), validate({ body: createSchema }), departuresController.createDeparture);
router.get("/agency/departures", ...agencyGuard, loadAgency(), validate({ query: departuresController.listQuery }), departuresController.getAgencyDepartures);
router.get("/departures/:id/availability", validate({ params: idParams }), departuresController.getDepartureAvailability);
router.get("/departures/:id", validate({ params: idParams }), departuresController.getDepartureById);
router.patch("/departures/:id", ...agencyGuard, loadAgency({ manage: true }), validate({ params: idParams, body: updateSchema }), departuresController.updateDeparture);

export default router;
