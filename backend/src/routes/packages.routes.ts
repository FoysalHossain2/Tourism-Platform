import { Router } from "express";
import { authenticate, authorizeRoles, loadAgency } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { idParams } from "../utils/http";
import { agencyPackageQuery, packageBody, publicPackageQuery, updatePackageSchema } from "../schemas/packages.schemas";
import * as packagesController from "../controllers/packages.controller";

const router = Router();

// ---------- Public ----------
router.get("/packages", validate({ query: publicPackageQuery }), packagesController.getPublicPackages);
router.get("/packages/:id/departures", validate({ params: idParams }), packagesController.getPackageDepartures);
router.get("/packages/:slug", packagesController.getPackageBySlug);

// ---------- Agency-owned ----------
const agencyGuard = [authenticate, authorizeRoles("agency")] as const;

router.post("/agency/packages", ...agencyGuard, loadAgency({ manage: true }), validate({ body: packageBody }), packagesController.createPackage);
router.get("/agency/packages", ...agencyGuard, loadAgency(), validate({ query: agencyPackageQuery }), packagesController.getAgencyPackages);
router.get("/agency/packages/:id", ...agencyGuard, loadAgency(), validate({ params: idParams }), packagesController.getAgencyPackageById);
router.patch("/agency/packages/:id", ...agencyGuard, loadAgency({ manage: true }), validate({ params: idParams, body: updatePackageSchema }), packagesController.updatePackage);
router.post("/agency/packages/:id/submit", ...agencyGuard, loadAgency({ manage: true, verified: true }), validate({ params: idParams }), packagesController.submitPackage);
router.delete("/agency/packages/:id", ...agencyGuard, loadAgency({ manage: true }), validate({ params: idParams }), packagesController.archivePackage);

export default router;
