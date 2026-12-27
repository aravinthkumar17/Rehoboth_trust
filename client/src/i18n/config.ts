export const locales = ["en"] as const;
export type Locale = string;
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localeHref(_locale: Locale, href: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  return href.replace(/^\/en(?=\/|$)/, "") || "/";
}

export function pageAlternates(_locale: Locale, path: string = "") {
  const canonical = path || "/";
  return {
    canonical,
    languages: {
      en: canonical,
      "x-default": canonical,
    },
  };
}
