import { Schema, model } from "mongoose";

export const DONATION_STATUSES = ["created", "paid", "failed"] as const;
export type DonationStatus = (typeof DONATION_STATUSES)[number];

export interface Donation {
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  amount: number; // smallest currency unit (paise for INR)
  currency: string;
  purpose?: string;
  message?: string;
  anonymous: boolean;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  status: DonationStatus;
}

const donationSchema = new Schema<Donation>(
  {
    donorName: { type: String, required: true, trim: true },
    donorEmail: { type: String, required: true, lowercase: true, trim: true },
    donorPhone: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 1 },
    currency: { type: String, required: true, default: "INR" },
    purpose: { type: String, trim: true },
    message: { type: String, trim: true },
    anonymous: { type: Boolean, default: false },
    razorpayOrderId: { type: String, required: true, unique: true },
    razorpayPaymentId: { type: String },
    razorpaySignature: { type: String },
    status: { type: String, enum: DONATION_STATUSES, default: "created" },
  },
  { timestamps: true }
);

export const DonationModel = model<Donation>("Donation", donationSchema);
