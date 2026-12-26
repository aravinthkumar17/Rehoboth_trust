import type { Request, Response } from "express";
import crypto from "node:crypto";
import Razorpay from "razorpay";
import { env } from "../config/env.js";
import { DonationModel } from "../models/donation.model.js";
import { HttpError } from "../utils/http-error.js";

// Plain `===`/`!==` on a secret-derived hex digest leaks timing information
// an attacker can use to guess it one byte at a time; compare in constant
// time instead. Different lengths are reported as a mismatch up front
// (not a secret-dependent leak — the digest length is always fixed).
function safeEqualHex(expectedHex: string, actualHex: string): boolean {
  const expected = Buffer.from(expectedHex, "hex");
  const actual = Buffer.from(actualHex, "hex");
  if (expected.length !== actual.length) {
    return false;
  }
  return crypto.timingSafeEqual(expected, actual);
}

function getRazorpayClient(): Razorpay {
  if (!env.razorpayKeyId || !env.razorpayKeySecret) {
    throw new HttpError(503, "Donations are not configured yet");
  }
  return new Razorpay({
    key_id: env.razorpayKeyId,
    key_secret: env.razorpayKeySecret,
  });
}

export async function createDonationOrder(req: Request, res: Response) {
  const {
    donorName,
    donorEmail,
    donorPhone,
    amount,
    purpose,
    message,
    anonymous,
  } = req.body as {
    donorName: string;
    donorEmail: string;
    donorPhone?: string;
    amount: number;
    purpose?: string;
    message?: string;
    anonymous: boolean;
  };

  const razorpay = getRazorpayClient();
  const amountInPaise = Math.round(amount * 100);

  const order = await razorpay.orders.create({
    amount: amountInPaise,
    currency: "INR",
    receipt: `rt_${Date.now()}`,
  });

  const donation = await DonationModel.create({
    donorName,
    donorEmail,
    donorPhone,
    amount: amountInPaise,
    currency: "INR",
    purpose,
    message,
    anonymous,
    razorpayOrderId: order.id,
    status: "created",
  });

  res.status(201).json({
    orderId: order.id,
    amount: amountInPaise,
    currency: "INR",
    keyId: env.razorpayKeyId,
    donationId: donation.id,
  });
}

export async function verifyDonationPayment(req: Request, res: Response) {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body as {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    };

  if (!env.razorpayKeySecret) {
    throw new HttpError(503, "Donations are not configured yet");
  }

  const expected = crypto
    .createHmac("sha256", env.razorpayKeySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (!safeEqualHex(expected, razorpay_signature)) {
    throw new HttpError(400, "Payment verification failed");
  }

  const donation = await DonationModel.findOneAndUpdate(
    { razorpayOrderId: razorpay_order_id },
    {
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      status: "paid",
    },
    { new: true }
  );

  if (!donation) {
    throw new HttpError(404, "Donation not found");
  }

  res.json({ donation });
}

export async function razorpayWebhook(req: Request, res: Response) {
  if (!env.razorpayWebhookSecret) {
    // Not configured yet: acknowledge so Razorpay doesn't retry forever,
    // but there is nothing to verify or apply.
    res.status(200).json({ received: true });
    return;
  }

  const signature = req.headers["x-razorpay-signature"];
  if (typeof signature !== "string" || !req.rawBody) {
    throw new HttpError(400, "Missing signature");
  }

  const expected = crypto
    .createHmac("sha256", env.razorpayWebhookSecret)
    .update(req.rawBody)
    .digest("hex");

  if (!safeEqualHex(expected, signature)) {
    throw new HttpError(400, "Invalid webhook signature");
  }

  const event = req.body as {
    event: string;
    payload: { payment: { entity: { id: string; order_id: string } } };
  };

  if (event.event === "payment.captured") {
    const { id: paymentId, order_id: orderId } = event.payload.payment.entity;
    await DonationModel.findOneAndUpdate(
      { razorpayOrderId: orderId },
      { status: "paid", razorpayPaymentId: paymentId }
    );
  } else if (event.event === "payment.failed") {
    const { order_id: orderId } = event.payload.payment.entity;
    await DonationModel.findOneAndUpdate(
      { razorpayOrderId: orderId },
      { status: "failed" }
    );
  }

  res.status(200).json({ received: true });
}

export async function listDonations(_req: Request, res: Response) {
  const donations = await DonationModel.find()
    .sort({ createdAt: -1 })
    .limit(200);
  res.json({ donations });
}
