import { Router } from "express";
import { validate } from "../middlewares/validate";
import { uploadPlacePhotos } from "../middlewares/multer.middleware";
import { destinationListQuery } from "../services/destinations.service";
import * as destinationsController from "../controllers/destinations.controller";

const router = Router();

router.get("/destinations", validate({ query: destinationListQuery }), destinationsController.getDestinations);
router.get("/destinations/featured", destinationsController.getFeaturedDestinations);
router.get("/destinations/regions", destinationsController.getDestinationRegions);
router.post("/destinations/submissions", uploadPlacePhotos, destinationsController.submitDestination);
router.get("/destinations/:slug", destinationsController.getDestinationBySlug);

export default router;
