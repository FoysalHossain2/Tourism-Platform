import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { idParams, paginationQuery } from "../utils/http";
import * as notificationsController from "../controllers/notifications.controller";

const router = Router();

router.get("/notifications/me", authenticate, validate({ query: paginationQuery.extend({ unread: z.enum(["true", "false"]).optional() }) }), notificationsController.getMyNotifications);
router.patch("/notifications/read-all", authenticate, notificationsController.markAllAsRead);
router.patch("/notifications/:id/read", authenticate, validate({ params: idParams }), notificationsController.markAsRead);

export default router;
