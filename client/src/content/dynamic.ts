import { getDictionary, type Dictionary } from "./i18n";
import {
  getSiteSettings,
  type SiteSettingsPayload,
  type BankDetails,
} from "@/lib/site-settings";
import type { Locale } from "@/i18n/config";

export type Content = Dictionary & { bankDetails: BankDetails };

export function mergeSiteSettings(
  dict: Dictionary,
  settings: SiteSettingsPayload,
  _locale: Locale
): Content {
  const loc = settings.en;

  return {
    ...dict,
    site: {
      ...dict.site,
      name: loc.name,
      shortName: loc.shortName,
      tagline: loc.tagline,
      actionTagline: loc.actionTagline,
      heroTagline: loc.heroTagline,
      description: loc.description,
      verse: { text: loc.verseText, reference: loc.verseReference },
    },
    founder: {
      name: loc.founderName,
      title: loc.founderTitle,
      summary: loc.founderSummary,
    },
    contact: {
      address: {
        label: loc.addressLabel,
        lines: settings.contact.addressLines,
      },
      secondaryAddress: {
        label: loc.secondaryAddressLabel,
        lines: settings.contact.secondaryAddressLines,
      },
      phones: settings.contact.phones,
      email: settings.contact.email,
      whatsapp: settings.contact.whatsapp,
    },
    social: settings.social,
    bankDetails: settings.bankDetails,
  };
}

export async function getContent(locale: Locale): Promise<Content> {
  const settings = await getSiteSettings();
  return mergeSiteSettings(getDictionary(locale), settings, locale);
}
