import { Router } from "express";
import { env } from "../config/env.js";
import { authRouter } from "./auth.routes.js";
import { storiesRouter } from "./stories.routes.js";
import { newsRouter } from "./news.routes.js";
import { donationsRouter } from "./donations.routes.js";
import { inquiriesRouter } from "./inquiries.routes.js";
import { settingsRouter } from "./settings.routes.js";
import { socialFeedRouter } from "./social-feed.routes.js";
import { bannerRouter } from "./banner.routes.js";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.json({ status: "ok", env: env.nodeEnv });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/stories", storiesRouter);
apiRouter.use("/news", newsRouter);
apiRouter.use("/donations", donationsRouter);
apiRouter.use("/inquiries", inquiriesRouter);
apiRouter.use("/settings", settingsRouter);
apiRouter.use("/social-feed", socialFeedRouter);
apiRouter.use("/banners", bannerRouter);
