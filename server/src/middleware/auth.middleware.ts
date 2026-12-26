import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/http-error.js";
import { verifyAuthToken, type AuthTokenPayload } from "../utils/jwt.js";
import type { AdminRole } from "../models/admin-user.model.js";

export const AUTH_COOKIE_NAME = "rt_session";

declare module "express-serve-static-core" {
  interface Request {
    admin?: AuthTokenPayload;
  }
}

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (typeof token !== "string") {
    throw new HttpError(401, "Not authenticated");
  }

  try {
    req.admin = verifyAuthToken(token);
  } catch {
    throw new HttpError(401, "Invalid or expired session");
  }

  next();
}

export function requireRole(...roles: AdminRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.admin || !roles.includes(req.admin.role)) {
      throw new HttpError(403, "Forbidden");
    }
    next();
  };
}
