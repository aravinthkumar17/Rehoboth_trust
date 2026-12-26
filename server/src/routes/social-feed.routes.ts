import { Router } from "express";
import { getSocialFeedRoute } from "../controllers/social-feed.controller.js";

export const socialFeedRouter = Router();

socialFeedRouter.get("/", getSocialFeedRoute);
