import { expireBooking } from "../services/bookings.service";
import { Booking } from "../models/booking.model";
import { logger } from "../utils/logger";

/**
 * In-process replacement for the (skipped) BullMQ expiry job.
 * Safe with several API instances: each expiry is a guarded state transition in MongoDB,
 * so seats are released exactly once no matter how many sweepers race.
 * Swap for a BullMQ repeatable job later without changing expireBooking().
 */
const INTERVAL_MS = 60_000;
let timer: NodeJS.Timeout | undefined;
let running = false;

export async function expireStaleBookings(batch = 100): Promise<number> {
  const stale = await Booking.find({ status: "pending_payment", expiresAt: { $lte: new Date() } }).sort({ expiresAt: 1 }).limit(batch).select("_id");
  let released = 0;
  for (const b of stale) {
    try { if (await expireBooking(b.id)) released++; } catch (err) { logger.error({ err, bookingId: b.id }, "Failed to expire booking"); }
  }
  return released;
}

export function startBookingExpiryJob() {
  timer = setInterval(async () => {
    if (running) return; // never overlap runs within one process
    running = true;
    try {
      const n = await expireStaleBookings();
      if (n) logger.info({ released: n }, "Expired stale bookings");
    } catch (err) { logger.error({ err }, "Booking expiry sweep failed"); }
    finally { running = false; }
  }, INTERVAL_MS);
  timer.unref();
  logger.info("Booking expiry job started");
}

export const stopBookingExpiryJob = () => { if (timer) clearInterval(timer); };
