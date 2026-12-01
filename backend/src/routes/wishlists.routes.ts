import { Router } from "express";
import { z } from "zod";
import { authenticate, authorizeRoles } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { objectId, paginationQuery } from "../utils/http";
import * as wishlistsController from "../controllers/wishlists.controller";

const router = Router();
const guard = [authenticate, authorizeRoles("tourist")] as const;

router.get("/wishlists/me", ...guard, validate({ query: paginationQuery }), wishlistsController.getMyWishlists);
router.post("/wishlists", ...guard, validate({ body: z.object({ packageId: objectId }) }), wishlistsController.addToWishlist);
router.delete("/wishlists/:packageId", ...guard, validate({ params: z.object({ packageId: objectId }) }), wishlistsController.removeFromWishlist);

export default router;
