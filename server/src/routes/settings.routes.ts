import { Router } from "express";
import {
  getSiteSettings,
  updateSiteSettings,
} from "../controllers/site-settings.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { siteSettingsSchema } from "../validation/site-settings.schema.js";

export const settingsRouter = Router();

settingsRouter.get("/", getSiteSettings);
settingsRouter.patch(
  "/",
  requireAuth,
  validateBody(siteSettingsSchema),
  updateSiteSettings
);
