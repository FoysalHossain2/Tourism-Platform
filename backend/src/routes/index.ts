import { Router } from "express";
import authRoutes from "./auth.routes";
import usersRoutes from "./users.routes";
import agenciesRoutes from "./agencies.routes";
import destinationsRoutes from "./destinations.routes";
import locationsRoutes from "./locations.routes";
import packagesRoutes from "./packages.routes";
import departuresRoutes from "./departures.routes";
import bookingsRoutes from "./bookings.routes";
import paymentsRoutes from "./payments.routes";
import guidesRoutes from "./guides.routes";
import reviewsRoutes from "./reviews.routes";
import wishlistsRoutes from "./wishlists.routes";
import notificationsRoutes from "./notifications.routes";
import adminRoutes from "./admin.routes";

// Every router declares full paths and per-route middleware; nothing is applied globally here.
const router = Router();
for (const r of [
  authRoutes,
  usersRoutes,
  agenciesRoutes,
  destinationsRoutes,
  locationsRoutes,
  packagesRoutes,
  departuresRoutes,
  bookingsRoutes,
  paymentsRoutes,
  guidesRoutes,
  reviewsRoutes,
  wishlistsRoutes,
  notificationsRoutes,
  adminRoutes,
]) {
  router.use(r);
}

export default router;
