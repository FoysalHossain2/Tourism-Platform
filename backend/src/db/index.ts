import mongoose from "mongoose";
import { env } from "../config/env";
import { DB_NAME } from "../constants";
import { logger } from "../utils/logger";

const connectDB = async (): Promise<void> => {
  try {
    mongoose.set("strictQuery", true);
    const connectionInstance = await mongoose.connect(env.MONGO_URI, {
      autoIndex: !env.isProd, // in production run `npm run db:indexes` deliberately
      serverSelectionTimeoutMS: 15_000,
    });
    logger.info(`MongoDB connected! DB HOST: ${connectionInstance.connection.host}`);
  } catch (error) {
    logger.error({ error }, "MongoDB connection FAILED");
    process.exit(1);
  }
};

export const disconnectDB = () => mongoose.disconnect();
export const connectDatabase = connectDB;
export const disconnectDatabase = disconnectDB;
export default connectDB;
