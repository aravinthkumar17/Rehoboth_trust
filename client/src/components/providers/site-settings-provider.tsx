"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SiteSettingsPayload } from "@/lib/site-settings";
import { getDictionary } from "@/content/i18n";
import { mergeSiteSettings, type Content } from "@/content/dynamic";
import type { Locale } from "@/i18n/config";

const SiteSettingsContext = createContext<SiteSettingsPayload | null>(null);

// Fetched once in the root layout (a Server Component) and handed down here
// so "use client" chrome components (Navbar, Footer, etc.) that pick their
// own locale via useLocale() can read admin-edited content without each
// doing its own fetch.
export function SiteSettingsProvider({
  settings,
  children,
}: {
  settings: SiteSettingsPayload;
  children: ReactNode;
}) {
  return (
    <SiteSettingsContext.Provider value={settings}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings(): SiteSettingsPayload {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) {
    throw new Error("useSiteSettings must be used within SiteSettingsProvider");
  }
  return ctx;
}

// Client-side equivalent of content/dynamic.ts's getContent(locale), using
// the settings already in context instead of fetching again.
export function useLocaleContent(locale: Locale): Content {
  const settings = useSiteSettings();
  return mergeSiteSettings(getDictionary(locale), settings, locale);
}
