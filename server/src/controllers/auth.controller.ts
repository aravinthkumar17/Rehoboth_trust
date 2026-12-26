import type { Request, Response } from "express";
import { AdminUserModel } from "../models/admin-user.model.js";
import { signAuthToken } from "../utils/jwt.js";
import { HttpError } from "../utils/http-error.js";
import { AUTH_COOKIE_NAME } from "../middleware/auth.middleware.js";
import { env } from "../config/env.js";

const COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };

  // AdminUser.email is stored lowercase+trimmed; match that here too, or a
  // correctly-spelled login with different casing fails with "Invalid
  // email or password" even though the account exists.
  const admin = await AdminUserModel.findOne({
    email: email.trim().toLowerCase(),
  });
  if (!admin || !(await admin.comparePassword(password))) {
    throw new HttpError(401, "Invalid email or password");
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAuthToken({ sub: admin.id, role: admin.role });

  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax",
    domain: env.cookieDomain,
    maxAge: COOKIE_MAX_AGE_MS,
  });

  res.json({ admin: admin.toJSON() });
}

export function logout(_req: Request, res: Response) {
  res.clearCookie(AUTH_COOKIE_NAME, { domain: env.cookieDomain });
  res.status(204).end();
}

export async function me(req: Request, res: Response) {
  const admin = await AdminUserModel.findById(req.admin?.sub);
  if (!admin) {
    throw new HttpError(401, "Not authenticated");
  }
  res.json({ admin: admin.toJSON() });
}
