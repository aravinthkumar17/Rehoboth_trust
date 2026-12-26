import { Router } from "express";
import {
  createDonationOrder,
  listDonations,
  razorpayWebhook,
  verifyDonationPayment,
} from "../controllers/donations.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { donationOrderLimiter } from "../middleware/rate-limit.middleware.js";
import {
  createOrderSchema,
  verifyPaymentSchema,
} from "../validation/donation.schema.js";

export const donationsRouter = Router();

donationsRouter.post(
  "/order",
  donationOrderLimiter,
  validateBody(createOrderSchema),
  createDonationOrder
);
donationsRouter.post(
  "/verify",
  validateBody(verifyPaymentSchema),
  verifyDonationPayment
);
donationsRouter.post("/webhook", razorpayWebhook);
donationsRouter.get("/admin/all", requireAuth, listDonations);
