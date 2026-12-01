import dotenv from "dotenv";
import connectDB, { disconnectDB } from "./db";
import { app } from "./app";
import { env } from "./config/env";
import { startBookingExpiryJob, stopBookingExpiryJob } from "./jobs/bookingExpiry";
import "./models";
import { logger } from "./utils/logger";

dotenv.config({ path: "./.env" });

connectDB()
  .then(() => {
    const server = app.listen(env.PORT, () => {
      logger.info(`⚙️ Server is running at port : ${env.PORT} (${env.NODE_ENV})`);
    });

    if (env.ENABLE_JOBS) startBookingExpiryJob();

    let closing = false;
    const shutdown = async (signal: string) => {
      if (closing) return;
      closing = true;
      logger.info(`${signal} received, shutting down`);
      stopBookingExpiryJob();
      server.close(async () => {
        await disconnectDB();
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 15_000).unref(); // force exit if connections hang
    };

    process.on("SIGINT", () => void shutdown("SIGINT"));
    process.on("SIGTERM", () => void shutdown("SIGTERM"));
    process.on("unhandledRejection", (err) => logger.error({ err }, "Unhandled rejection"));
  })
  .catch((err) => {
    logger.error({ err }, "MongoDB connection failed !!!");
    process.exit(1);
  });
