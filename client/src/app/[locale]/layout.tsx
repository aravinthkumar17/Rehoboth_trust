import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, isLocale } from "@/i18n/config";
import { getContent } from "@/content/dynamic";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const { site } = await getContent(rawLocale);

  return {
    title: {
      default: `${site.name} — ${site.tagline}`,
      template: `%s | ${site.shortName}`,
    },
    description: site.description,
    openGraph: {
      locale: site.locale,
      title: site.name,
      description: site.description,
    },
    twitter: {
      title: site.name,
      description: site.description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <>{children}</>;
}
