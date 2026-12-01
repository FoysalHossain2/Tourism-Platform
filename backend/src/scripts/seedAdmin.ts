import { connectDatabase, disconnectDatabase } from "../db";
import { env } from "../config/env";
import { hashPassword } from "../services/auth.service";
import { User } from "../models/user.model";

// Admins are never created through the public API. Run: ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run seed:admin
(async () => {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (min 12 chars) in .env");
  await connectDatabase();
  const email = env.ADMIN_EMAIL.toLowerCase();
  if (await User.exists({ email })) {
    console.log(`User ${email} already exists. Nothing to do.`);
  } else {
    await User.create({ firstName: "Platform", lastName: "Admin", email, passwordHash: await hashPassword(env.ADMIN_PASSWORD), role: "admin", emailVerified: true });
    console.log(`Admin ${email} created. Remove ADMIN_PASSWORD from .env now.`);
  }
  await disconnectDatabase();
})().catch((e) => { console.error(e.message); process.exit(1); });
