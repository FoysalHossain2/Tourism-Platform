import { Router } from "express";
import { validate } from "../middlewares/validate";
import upload from "../middlewares/multer.middleware";
import { destinationListQuery } from "../services/destinations.service";
import * as destinationsController from "../controllers/destinations.controller";

const router = Router();

router.get("/destinations", validate({ query: destinationListQuery }), destinationsController.getDestinations);
router.post("/destinations/submissions", upload.array("photos", 10), destinationsController.submitDestination);
router.get("/destinations/featured", destinationsController.getFeaturedDestinations);
router.get("/destinations/regions", destinationsController.getDestinationRegions);
router.get("/destinations/:slug", destinationsController.getDestinationBySlug);

export default router;
