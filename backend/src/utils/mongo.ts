import mongoose, { type ClientSession } from "mongoose";

/** Runs fn inside a MongoDB transaction (requires a replica set). Retries transient errors. */
export async function withTransaction<T>(fn: (session: ClientSession) => Promise<T>): Promise<T> {
  const session = await mongoose.startSession();
  try {
    let result!: T;
    await session.withTransaction(
      async () => {
        result = await fn(session);
      },
      { writeConcern: { w: "majority" } },
    );
    return result;
  } finally {
    await session.endSession();
  }
}

export const isDuplicateKey = (e: unknown): boolean => (e as { code?: number })?.code === 11000;
