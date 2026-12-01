import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middlewares/auth";
import { validate } from "../middlewares/validate";
import { passwordSchema } from "../schemas/auth.schemas";
import * as usersController from "../controllers/users.controller";

const router = Router();

const updateMeSchema = z.object({
  firstName: z.string().trim().min(1).max(80).optional(),
  lastName: z.string().trim().min(1).max(80).optional(),
  phone: z.string().trim().min(6).max(20).optional(),
  avatar: z.object({ url: z.string().url(), publicId: z.string().optional() }).optional(),
});
const passwordChangeSchema = z.object({ currentPassword: z.string().min(1), newPassword: passwordSchema });

router.get("/users/me", authenticate, usersController.getMe);
router.patch("/users/me", authenticate, validate({ body: updateMeSchema }), usersController.updateMe);
router.patch("/users/me/password", authenticate, validate({ body: passwordChangeSchema }), usersController.changePassword);
router.delete("/users/me", authenticate, usersController.requestAccountDeletion);

export default router;
