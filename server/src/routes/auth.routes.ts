import { Router } from "express";
import { login, logout, me } from "../controllers/auth.controller.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { loginSchema } from "../validation/auth.schema.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { loginLimiter } from "../middleware/rate-limit.middleware.js";

export const authRouter = Router();

authRouter.post("/login", loginLimiter, validateBody(loginSchema), login);
authRouter.post("/logout", logout);
authRouter.get("/me", requireAuth, me);
