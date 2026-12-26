import { Schema, model } from "mongoose";

export const INQUIRY_TYPES = [
  "contact",
  "volunteer",
  "partner",
  "sponsor",
] as const;
export type InquiryType = (typeof INQUIRY_TYPES)[number];

export interface Inquiry {
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  message: string;
  read: boolean;
}

const inquirySchema = new Schema<Inquiry>(
  {
    type: { type: String, enum: INQUIRY_TYPES, required: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    organization: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const InquiryModel = model<Inquiry>("Inquiry", inquirySchema);
