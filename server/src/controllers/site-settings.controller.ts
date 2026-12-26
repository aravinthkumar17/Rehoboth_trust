import type { Request, Response } from "express";
import { SiteSettingsModel } from "../models/site-settings.model.js";
import { DEFAULT_SITE_SETTINGS } from "../config/site-settings-defaults.js";

export async function getSiteSettings(_req: Request, res: Response) {
  let settings = await SiteSettingsModel.findOne();
  if (!settings) {
    settings = await SiteSettingsModel.create(DEFAULT_SITE_SETTINGS);
  }
  res.json({ settings });
}

export async function updateSiteSettings(req: Request, res: Response) {
  let settings = await SiteSettingsModel.findOne();
  if (!settings) {
    settings = new SiteSettingsModel(DEFAULT_SITE_SETTINGS);
  }
  settings.set(req.body);
  await settings.save();
  res.json({ settings });
}
