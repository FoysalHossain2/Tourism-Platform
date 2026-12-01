import mongoose from "mongoose";
import { connectDatabase, disconnectDatabase } from "../db";
import "../models";

// Run on deploy (production has autoIndex off): npm run db:indexes
(async () => {
  await connectDatabase();
  for (const name of mongoose.modelNames()) {
    await mongoose.model(name).syncIndexes();
    console.log(`indexes synced: ${name}`);
  }
  await disconnectDatabase();
})().catch((e) => { console.error(e); process.exit(1); });
