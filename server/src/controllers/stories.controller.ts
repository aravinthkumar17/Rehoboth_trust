import type { Request, Response } from "express";
import { StoryModel } from "../models/story.model.js";
import { HttpError } from "../utils/http-error.js";

// A defensive cap, not real pagination: keeps a single request bounded as
// the collection grows, without changing the response shape admin/public
// callers already depend on.
const LIST_CAP = 200;

export async function listPublishedStories(_req: Request, res: Response) {
  const stories = await StoryModel.find({ published: true })
    .sort({ publishedAt: -1 })
    .limit(LIST_CAP);
  res.json({ stories });
}

export async function getPublishedStory(req: Request, res: Response) {
  const story = await StoryModel.findOne({
    slug: req.params.slug,
    published: true,
  });
  if (!story) {
    throw new HttpError(404, "Story not found");
  }
  res.json({ story });
}

export async function listAllStories(_req: Request, res: Response) {
  const stories = await StoryModel.find()
    .sort({ createdAt: -1 })
    .limit(LIST_CAP);
  res.json({ stories });
}

export async function createStory(req: Request, res: Response) {
  const body = req.body as Record<string, unknown>;
  const story = await StoryModel.create({
    ...body,
    publishedAt: body.published ? new Date() : undefined,
  });
  res.status(201).json({ story });
}

export async function updateStory(req: Request, res: Response) {
  const existing = await StoryModel.findById(req.params.id);
  if (!existing) {
    throw new HttpError(404, "Story not found");
  }

  const body = req.body as Record<string, unknown>;
  if (body.published && !existing.published) {
    body.publishedAt = new Date();
  }

  Object.assign(existing, body);
  await existing.save();
  res.json({ story: existing });
}

export async function deleteStory(req: Request, res: Response) {
  const deleted = await StoryModel.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new HttpError(404, "Story not found");
  }
  res.status(204).end();
}
