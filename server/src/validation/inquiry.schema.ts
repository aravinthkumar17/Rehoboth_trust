import { z } from "zod";
import { INQUIRY_TYPES } from "../models/inquiry.model.js";

export const createInquirySchema = z.object({
  type: z.enum(INQUIRY_TYPES),
  name: z.string().min(1).max(200),
  email: z.string().email(),
  phone: z.string().min(1).max(30),
  organization: z.string().max(200).optional(),
  message: z.string().min(1).max(5000),
});

export const inquiryUpdateSchema = z.object({
  read: z.boolean(),
});
