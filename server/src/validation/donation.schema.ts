import { z } from "zod";

export const createOrderSchema = z.object({
  donorName: z.string().min(1),
  donorEmail: z.string().email(),
  donorPhone: z.string().min(1),
  // Rupees, not paise — the server converts to the smallest currency unit.
  // Upper bound is a sanity cap (guards against a typo'd amount or scripted
  // abuse hitting the Razorpay order API), not a real donation ceiling.
  amount: z.number().positive().min(1).max(1000000),
  purpose: z.string().optional(),
  message: z.string().optional(),
  anonymous: z.boolean().default(false),
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});
