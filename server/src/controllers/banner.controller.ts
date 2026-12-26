import type { Request, Response } from "express";
import { BannerModel } from "../models/banner.model.js";
import { DEFAULT_BANNERS } from "../config/banner-defaults.js";
import { HttpError } from "../utils/http-error.js";

// A defensive cap, not real pagination: keeps a single request bounded as
// the collection grows, without changing the response shape admin/public
// callers already depend on.
const LIST_CAP = 50;

// Seeds the slider with real site content the first time it's requested
// (same pattern as site-settings' "create defaults if none exist"), so the
// feature launches already populated instead of blank. Runs at most once —
// a no-op as soon as any banner exists, admin-created or not.
async function ensureSeeded() {
  const count = await BannerModel.countDocuments();
  if (count === 0) {
    await BannerModel.insertMany(DEFAULT_BANNERS);
  }
}

export async function listPublishedBanners(_req: Request, res: Response) {
  await ensureSeeded();
  const banners = await BannerModel.find({ active: true })
    .sort({ order: 1 })
    .limit(LIST_CAP);
  res.json({ banners });
}

export async function listAllBanners(_req: Request, res: Response) {
  await ensureSeeded();
  const banners = await BannerModel.find().sort({ order: 1 }).limit(LIST_CAP);
  res.json({ banners });
}

export async function createBanner(req: Request, res: Response) {
  const banner = await BannerModel.create(req.body);
  res.status(201).json({ banner });
}

export async function updateBanner(req: Request, res: Response) {
  const existing = await BannerModel.findById(req.params.id);
  if (!existing) {
    throw new HttpError(404, "Banner not found");
  }
  Object.assign(existing, req.body);
  await existing.save();
  res.json({ banner: existing });
}

export async function deleteBanner(req: Request, res: Response) {
  const deleted = await BannerModel.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new HttpError(404, "Banner not found");
  }
  res.status(204).end();
}
