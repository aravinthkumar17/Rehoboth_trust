export const locales = ["en"] as const;
export type Locale = string;
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localeHref(locale: Locale, href: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  if (locales.some((l) => href === `/${l}` || href.startsWith(`/${l}/`))) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

export function pageAlternates(locale: Locale, path: string = "") {
  const languages = { en: `/en${path}` } as Record<string, string>;
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...languages,
      "x-default": `/${defaultLocale}${path}`,
    },
  };
}
