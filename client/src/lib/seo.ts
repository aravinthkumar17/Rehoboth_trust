import { defaultLocale, type Locale } from "@/i18n/config";

export interface BreadcrumbItem {
  /** Human-readable label. */
  name: string;
  /** Locale-agnostic path, e.g. "" for home or "/about". */
  path: string;
}

/** BreadcrumbList JSON-LD for an inner page, always rooted at the home page. */
export function breadcrumbJsonLd(
  siteUrl: string,
  locale: Locale,
  items: BreadcrumbItem[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}/${locale}${item.path}`,
    })),
  };
}

/** WebPage JSON-LD describing the current page within the site. */
export function webPageJsonLd(
  siteUrl: string,
  locale: Locale,
  path: string,
  name: string,
  description?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    ...(description && { description }),
    url: `${siteUrl}/${locale}${path}`,
    inLanguage: locale === defaultLocale ? "en-IN" : "ta-IN",
    isPartOf: {
      "@type": "WebSite",
      url: siteUrl,
    },
  };
}
