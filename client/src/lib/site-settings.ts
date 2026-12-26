import { API_URL } from "./api";
import {
  site as enSite,
  founder as enFounder,
  contact as enContact,
  social as enSocial,
} from "@/content/site";
import {
  site as taSite,
  founder as taFounder,
  contact as taContact,
} from "@/content/site.ta";

export interface SiteSettingsLocaleContent {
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

export interface SiteSettingsContact {
  addressLines: string[];
  secondaryAddressLines: string[];
  phones: string[];
  email: string;
  whatsapp: string;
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

export interface SiteSettingsPayload {
  en: SiteSettingsLocaleContent;
  ta: SiteSettingsLocaleContent;
  contact: SiteSettingsContact;
  social: SocialLink[];
  bankDetails: BankDetails;
}

interface SiteDict {
  name: string;
  shortName: string;
  tagline: string;
  actionTagline: string;
  heroTagline: string;
  description: string;
  verse: { text: string; reference: string };
}

interface FounderDict {
  name: string;
  title: string;
  summary: string;
}

interface ContactDict {
  address: { label: string };
  secondaryAddress: { label: string };
}

function toLocaleContent(
  s: SiteDict,
  f: FounderDict,
  c: ContactDict
): SiteSettingsLocaleContent {
  return {
    name: s.name,
    shortName: s.shortName,
    tagline: s.tagline,
    actionTagline: s.actionTagline,
    heroTagline: s.heroTagline,
    verseText: s.verse.text,
    verseReference: s.verse.reference,
    description: s.description,
    founderName: f.name,
    founderTitle: f.title,
    founderSummary: f.summary,
    addressLabel: c.address.label,
    secondaryAddressLabel: c.secondaryAddress.label,
  };
}

// Reuses the static EN/TA content as the fallback if the API is unreachable
// — same defensive pattern as the Razorpay/donation routes: the public site
// keeps working, just without whatever an admin has since edited.
const FALLBACK_SETTINGS: SiteSettingsPayload = {
  en: toLocaleContent(enSite, enFounder, enContact),
  ta: toLocaleContent(taSite, taFounder, taContact),
  contact: {
    addressLines: [...enContact.address.lines],
    secondaryAddressLines: [...enContact.secondaryAddress.lines],
    phones: [...enContact.phones],
    email: enContact.email,
    whatsapp: enContact.whatsapp,
  },
  social: [...enSocial],
  bankDetails: {
    accountName: "",
    accountNumber: "",
    ifsc: "",
    bankName: "",
    branch: "",
    upiId: "",
  },
};

export async function getSiteSettings(): Promise<SiteSettingsPayload> {
  try {
    const res = await fetch(`${API_URL}/settings`, {
      next: { revalidate: 60, tags: ["site-settings"] },
    });
    if (!res.ok) return FALLBACK_SETTINGS;
    const data = (await res.json()) as { settings: SiteSettingsPayload };
    return data.settings;
  } catch {
    return FALLBACK_SETTINGS;
  }
}
