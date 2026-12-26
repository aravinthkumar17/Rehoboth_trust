import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/common/coming-soon";
import { getDictionary } from "@/content/i18n";
import { isLocale, defaultLocale, pageAlternates } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { stubs } = getDictionary(locale);
  return {
    title: stubs.transparency.title,
    description: stubs.transparency.description,
    alternates: pageAlternates(locale, "/transparency"),
    // No real transparency/reporting content is published yet (see
    // ComingSoonPage below) — keep this out of search results until there is.
    robots: { index: false, follow: true },
  };
}

export default async function TransparencyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { stubs } = getDictionary(locale);

  return (
    <ComingSoonPage
      locale={locale}
      eyebrow={stubs.transparency.eyebrow}
      title={stubs.transparency.title}
      description={stubs.transparency.description}
    />
  );
}
