import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import type { AdminRole } from "../models/admin-user.model.js";

export interface AuthTokenPayload {
  sub: string;
  role: AdminRole;
}

export function signAuthToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"],
  });
}

export function verifyAuthToken(token: string): AuthTokenPayload {
  return jwt.verify(token, env.jwtSecret) as AuthTokenPayload;
}
