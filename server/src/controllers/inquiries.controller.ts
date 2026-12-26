import type { Request, Response } from "express";
import { InquiryModel } from "../models/inquiry.model.js";
import { HttpError } from "../utils/http-error.js";

const LIST_CAP = 200;

export async function createInquiry(req: Request, res: Response) {
  const inquiry = await InquiryModel.create(req.body);
  res.status(201).json({ inquiry });
}

export async function listInquiries(_req: Request, res: Response) {
  const inquiries = await InquiryModel.find()
    .sort({ createdAt: -1 })
    .limit(LIST_CAP);
  res.json({ inquiries });
}

export async function updateInquiry(req: Request, res: Response) {
  const inquiry = await InquiryModel.findById(req.params.id);
  if (!inquiry) {
    throw new HttpError(404, "Inquiry not found");
  }
  inquiry.read = req.body.read;
  await inquiry.save();
  res.json({ inquiry });
}

export async function deleteInquiry(req: Request, res: Response) {
  const deleted = await InquiryModel.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new HttpError(404, "Inquiry not found");
  }
  res.status(204).end();
}
