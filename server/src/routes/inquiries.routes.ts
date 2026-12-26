import { Router } from "express";
import {
  createInquiry,
  deleteInquiry,
  listInquiries,
  updateInquiry,
} from "../controllers/inquiries.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { inquiryLimiter } from "../middleware/rate-limit.middleware.js";
import {
  createInquirySchema,
  inquiryUpdateSchema,
} from "../validation/inquiry.schema.js";

export const inquiriesRouter = Router();

inquiriesRouter.post(
  "/",
  inquiryLimiter,
  validateBody(createInquirySchema),
  createInquiry
);

inquiriesRouter.get("/admin/all", requireAuth, listInquiries);
inquiriesRouter.patch(
  "/admin/:id",
  requireAuth,
  validateBody(inquiryUpdateSchema),
  updateInquiry
);
inquiriesRouter.delete("/admin/:id", requireAuth, deleteInquiry);
