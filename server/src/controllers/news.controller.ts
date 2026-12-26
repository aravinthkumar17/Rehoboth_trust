import type { Request, Response } from "express";
import { NewsItemModel } from "../models/news.model.js";
import { HttpError } from "../utils/http-error.js";

// A defensive cap, not real pagination: keeps a single request bounded as
// the collection grows, without changing the response shape admin/public
// callers already depend on.
const LIST_CAP = 200;

export async function listPublishedNews(_req: Request, res: Response) {
  const news = await NewsItemModel.find({ published: true })
    .sort({ date: -1 })
    .limit(LIST_CAP);
  res.json({ news });
}

export async function getPublishedNews(req: Request, res: Response) {
  const item = await NewsItemModel.findOne({
    slug: req.params.slug,
    published: true,
  });
  if (!item) {
    throw new HttpError(404, "News item not found");
  }
  res.json({ news: item });
}

export async function listAllNews(_req: Request, res: Response) {
  const news = await NewsItemModel.find().sort({ date: -1 }).limit(LIST_CAP);
  res.json({ news });
}

export async function createNews(req: Request, res: Response) {
  const news = await NewsItemModel.create(req.body);
  res.status(201).json({ news });
}

export async function updateNews(req: Request, res: Response) {
  const existing = await NewsItemModel.findById(req.params.id);
  if (!existing) {
    throw new HttpError(404, "News item not found");
  }
  Object.assign(existing, req.body);
  await existing.save();
  res.json({ news: existing });
}

export async function deleteNews(req: Request, res: Response) {
  const deleted = await NewsItemModel.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new HttpError(404, "News item not found");
  }
  res.status(204).end();
}
