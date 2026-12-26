import { Router } from "express";
import {
  createNews,
  deleteNews,
  getPublishedNews,
  listAllNews,
  listPublishedNews,
  updateNews,
} from "../controllers/news.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { newsSchema, newsUpdateSchema } from "../validation/news.schema.js";

export const newsRouter = Router();

newsRouter.get("/", listPublishedNews);
newsRouter.get("/:slug", getPublishedNews);

newsRouter.get("/admin/all", requireAuth, listAllNews);
newsRouter.post("/admin", requireAuth, validateBody(newsSchema), createNews);
newsRouter.patch(
  "/admin/:id",
  requireAuth,
  validateBody(newsUpdateSchema),
  updateNews
);
newsRouter.delete("/admin/:id", requireAuth, deleteNews);
