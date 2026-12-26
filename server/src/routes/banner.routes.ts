import { Router } from "express";
import {
  createBanner,
  deleteBanner,
  listAllBanners,
  listPublishedBanners,
  updateBanner,
} from "../controllers/banner.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import {
  bannerSchema,
  bannerUpdateSchema,
} from "../validation/banner.schema.js";

export const bannerRouter = Router();

bannerRouter.get("/", listPublishedBanners);

bannerRouter.get("/admin/all", requireAuth, listAllBanners);
bannerRouter.post(
  "/admin",
  requireAuth,
  validateBody(bannerSchema),
  createBanner
);
bannerRouter.patch(
  "/admin/:id",
  requireAuth,
  validateBody(bannerUpdateSchema),
  updateBanner
);
bannerRouter.delete("/admin/:id", requireAuth, deleteBanner);
