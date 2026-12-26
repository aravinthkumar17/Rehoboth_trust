import { getDictionary, type Dictionary } from "./i18n";
import {
  getSiteSettings,
  type SiteSettingsPayload,
  type BankDetails,
} from "@/lib/site-settings";
import type { Locale } from "@/i18n/config";

// The merged shape every page/component reads instead of the static
// Dictionary: identity/founder/contact/social/bankDetails are overlaid from
// admin-edited settings, everything else (nav, pillars, legal pages, etc.)
// stays the static per-locale content.
export type Content = Dictionary & { bankDetails: BankDetails };

export function mergeSiteSettings(
  dict: Dictionary,
  settings: SiteSettingsPayload,
  locale: Locale
): Content {
  const loc = settings[locale];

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
