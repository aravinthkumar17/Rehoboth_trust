"use client";

import { usePathname } from "next/navigation";
import { defaultLocale, isLocale, type Locale } from "./config";

/** Reads the current locale from the URL path. Falls back to "en" (e.g. on /admin, which has no locale segment). */
export function useLocale(): Locale {
  const pathname = usePathname() ?? "";
  const segment = pathname.split("/")[1] ?? "";
  return isLocale(segment) ? segment : defaultLocale;
}

/** The current pathname with its locale segment stripped, e.g. "/ta/donate" -> "/donate". */
export function usePathWithoutLocale(): string {
  const pathname = usePathname() ?? "";
  const locale = pathname.split("/")[1] ?? "";
  if (!isLocale(locale)) return pathname;
  const rest = pathname.slice(`/${locale}`.length);
  return rest === "" ? "/" : rest;
}
