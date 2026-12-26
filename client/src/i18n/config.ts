export const locales = ["en", "ta"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Prefixes an internal href with the given locale. Leaves external links,
 * anchors, `tel:`/`mailto:` and already-prefixed hrefs untouched.
 */
export function localeHref(locale: Locale, href: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  if (locales.some((l) => href === `/${l}` || href.startsWith(`/${l}/`))) {
    return href;
  }
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

/**
 * Builds a page's own canonical + hreflang `alternates` metadata. `path`
 * is locale-agnostic (e.g. "" for home, "/about") since every locale
 * shares the same path shape under `/[locale]`.
 */
export function pageAlternates(locale: Locale, path: string = "") {
  const languages = Object.fromEntries(
    locales.map((l) => [l, `/${l}${path}`])
  ) as Record<Locale, string>;

  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...languages,
      "x-default": `/${defaultLocale}${path}`,
    },
  };
}
