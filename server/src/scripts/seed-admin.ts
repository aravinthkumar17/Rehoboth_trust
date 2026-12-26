import bcrypt from "bcryptjs";
import { connectDb } from "../db/connect.js";
import { AdminUserModel } from "../models/admin-user.model.js";
import mongoose from "mongoose";

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME ?? "Admin";

  if (!email || !password) {
    console.error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD env vars before running this script."
    );
    process.exit(1);
  }

  await connectDb();

  const existing = await AdminUserModel.findOne({ email });
  if (existing) {
    console.error(`An admin with email ${email} already exists.`);
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const admin = await AdminUserModel.create({
    name,
    email,
    passwordHash,
    role: "superadmin",
  });

  console.log(`Created admin user ${admin.email} (${admin.id}).`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Failed to seed admin:", err);
  process.exit(1);
});
