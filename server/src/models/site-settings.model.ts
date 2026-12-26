import { Schema, model } from "mongoose";

export interface LocaleContent {
  name: string;
  shortName: string;
  tagline: string;
  actionTagline: string;
  heroTagline: string;
  verseText: string;
  verseReference: string;
  description: string;
  founderName: string;
  founderTitle: string;
  founderSummary: string;
  addressLabel: string;
  secondaryAddressLabel: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface BankDetails {
  accountName: string;
  accountNumber: string;
  ifsc: string;
  bankName: string;
  branch: string;
  upiId: string;
}

export interface SocialFeedConfig {
  // Public information (shown on the channel itself), not a secret — safe
  // to store here and return from the public GET, unlike the Instagram/
  // Facebook access tokens, which live only in server env vars.
  youtubeChannelId: string;
}

export interface SiteSettings {
  en: LocaleContent;
  ta: LocaleContent;
  contact: {
    addressLines: string[];
    secondaryAddressLines: string[];
    phones: string[];
    email: string;
    whatsapp: string;
  };
  social: SocialLink[];
  bankDetails: BankDetails;
  socialFeed: SocialFeedConfig;
}

const localeContentSchema = new Schema<LocaleContent>(
  {
    name: { type: String, required: true, trim: true },
    shortName: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    actionTagline: { type: String, required: true, trim: true },
    heroTagline: { type: String, required: true, trim: true },
    verseText: { type: String, required: true },
    verseReference: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    founderName: { type: String, required: true, trim: true },
    founderTitle: { type: String, required: true, trim: true },
    founderSummary: { type: String, required: true },
    addressLabel: { type: String, required: true, trim: true },
    secondaryAddressLabel: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const socialLinkSchema = new Schema<SocialLink>(
  {
    label: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const siteSettingsSchema = new Schema<SiteSettings>(
  {
    en: { type: localeContentSchema, required: true },
    ta: { type: localeContentSchema, required: true },
    contact: {
      addressLines: { type: [String], required: true },
      secondaryAddressLines: { type: [String], required: true },
      phones: { type: [String], required: true },
      email: { type: String, required: true, trim: true, lowercase: true },
      whatsapp: { type: String, required: true, trim: true },
    },
    social: { type: [socialLinkSchema], default: [] },
    bankDetails: {
      accountName: { type: String, default: "", trim: true },
      accountNumber: { type: String, default: "", trim: true },
      ifsc: { type: String, default: "", trim: true },
      bankName: { type: String, default: "", trim: true },
      branch: { type: String, default: "", trim: true },
      upiId: { type: String, default: "", trim: true },
    },
    socialFeed: {
      youtubeChannelId: { type: String, default: "", trim: true },
    },
  },
  { timestamps: true }
);

// Singleton collection: callers always `findOne()` and lazily create the
// one document from DEFAULT_SITE_SETTINGS if it doesn't exist yet.
export const SiteSettingsModel = model<SiteSettings>(
  "SiteSettings",
  siteSettingsSchema
);
