import { Router } from "express";
import {
  createStory,
  deleteStory,
  getPublishedStory,
  listAllStories,
  listPublishedStories,
  updateStory,
} from "../controllers/stories.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { storySchema, storyUpdateSchema } from "../validation/story.schema.js";

export const storiesRouter = Router();

storiesRouter.get("/", listPublishedStories);
storiesRouter.get("/:slug", getPublishedStory);

storiesRouter.get("/admin/all", requireAuth, listAllStories);
storiesRouter.post(
  "/admin",
  requireAuth,
  validateBody(storySchema),
  createStory
);
storiesRouter.patch(
  "/admin/:id",
  requireAuth,
  validateBody(storyUpdateSchema),
  updateStory
);
storiesRouter.delete("/admin/:id", requireAuth, deleteStory);
