import { Router } from "express";
import { z } from "zod";
import { authenticate, authorizeRoles, loadAgency } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import * as agenciesController from "../controllers/agencies.controller";

const router = Router();

const contact = z.object({ email: z.string().email().optional(), phone: z.string().max(20).optional(), website: z.string().url().optional() });
const address = z.object({ line1: z.string().max(200).optional(), city: z.string().max(100).optional(), district: z.string().max(100).optional(), country: z.string().max(100).optional() });
const createAgencySchema = z.object({
  name: z.string().trim().min(3).max(150),
  description: z.string().trim().max(5000).default(""),
  tradeLicenseNumber: z.string().trim().max(100).optional(),
  contact: contact.optional(),
  address: address.optional(),
  logo: z.object({ url: z.string().url(), publicId: z.string().optional() }).optional(),
});
const updateAgencySchema = createAgencySchema.partial();

const manager = [authenticate, authorizeRoles("agency"), loadAgency()] as const;

const addMemberSchema = z.object({ email: z.string().trim().toLowerCase().email(), memberRole: z.enum(["manager", "staff"]) });

const createGuideSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().min(6).max(20).optional(),
  bio: z.string().max(3000).default(""),
  languages: z.array(z.string().max(40)).max(15).default([]),
  expertise: z.array(z.string().max(60)).max(20).default([]),
  experienceYears: z.number().int().min(0).max(70).default(0),
});

// Apply to become an agency
router.post("/agencies", authenticate, authorizeRoles("tourist"), validate({ body: createAgencySchema }), agenciesController.createAgency);
router.get("/agencies/me", authenticate, loadAgency(), agenciesController.getMyAgency);
router.patch("/agencies/me", authenticate, loadAgency({ manage: true }), validate({ body: updateAgencySchema }), agenciesController.updateMyAgency);
router.get("/agencies/:slug", agenciesController.getAgencyBySlug);

// Agency dashboard & revenue
router.get("/agency/dashboard", ...manager, agenciesController.getAgencyDashboard);
router.get("/agency/revenue", ...manager, agenciesController.getAgencyRevenue);

// Team members
router.get("/agency/members", ...manager, agenciesController.getAgencyMembers);
router.post("/agency/members", authenticate, authorizeRoles("agency"), loadAgency({ manage: true, verified: true }), validate({ body: addMemberSchema }), agenciesController.addAgencyMember);
router.delete("/agency/members/:id", authenticate, authorizeRoles("agency"), loadAgency({ manage: true }), agenciesController.removeAgencyMember);

// Guides owned by agency
router.post("/agency/guides", authenticate, authorizeRoles("agency"), loadAgency({ manage: true, verified: true }), validate({ body: createGuideSchema }), agenciesController.createGuide);
router.get("/agency/guides", ...manager, agenciesController.getAgencyGuides);

export default router;