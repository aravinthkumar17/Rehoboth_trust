import type { Request, Response } from "express";
import { SiteSettingsModel } from "../models/site-settings.model.js";
import { DEFAULT_SITE_SETTINGS } from "../config/site-settings-defaults.js";
import { getSocialFeed } from "../services/social-feed.service.js";

export async function getSocialFeedRoute(_req: Request, res: Response) {
  let settings = await SiteSettingsModel.findOne();
  if (!settings) {
    settings = await SiteSettingsModel.create(DEFAULT_SITE_SETTINGS);
  }

  const posts = await getSocialFeed(settings.socialFeed.youtubeChannelId);
  res.json({ posts });
}
