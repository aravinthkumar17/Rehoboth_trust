import { z } from "zod";

const localeContentSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  tagline: z.string().min(1),
  actionTagline: z.string().min(1),
  heroTagline: z.string().min(1),
  verseText: z.string().min(1),
  verseReference: z.string().min(1),
  description: z.string().min(1),
  founderName: z.string().min(1),
  founderTitle: z.string().min(1),
  founderSummary: z.string().min(1),
  addressLabel: z.string().min(1),
  secondaryAddressLabel: z.string().min(1),
});

const contactSchema = z.object({
  addressLines: z.array(z.string().min(1)).min(1),
  secondaryAddressLines: z.array(z.string().min(1)).min(1),
  phones: z.array(z.string().min(1)).min(1),
  email: z.string().email(),
  whatsapp: z.string().min(1),
});

const socialLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().url(),
});

const bankDetailsSchema = z.object({
  accountName: z.string(),
  accountNumber: z.string(),
  ifsc: z.string(),
  bankName: z.string(),
  branch: z.string(),
  upiId: z.string(),
});

const socialFeedSchema = z.object({
  youtubeChannelId: z.string(),
});

// The admin form always submits the whole document (not a sparse patch), so
// this is the one schema for both the lazy-create default and the PATCH body
// — no .partial() involved, so there's no default-reset pitfall to worry about.
export const siteSettingsSchema = z.object({
  en: localeContentSchema,
  ta: localeContentSchema,
  contact: contactSchema,
  social: z.array(socialLinkSchema).default([]),
  bankDetails: bankDetailsSchema,
  socialFeed: socialFeedSchema,
});
