import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { ComingSoonPage } from "@/components/common/coming-soon";
import { ChildrenEducationDetail } from "@/components/our-work/children-education-detail";
import { LivelihoodFarmingDetail } from "@/components/our-work/livelihood-farming-detail";
import { TribalCoastalDetail } from "@/components/our-work/tribal-coastal-detail";
import { CommunityCareReliefDetail } from "@/components/our-work/community-care-relief-detail";
import { EnvironmentDetail } from "@/components/our-work/environment-detail";
import { JsonLd } from "@/components/common/json-ld";
import { getDictionary } from "@/content/i18n";
import { site } from "@/content/site";
import {
  isLocale,
  defaultLocale,
  locales,
  pageAlternates,
  type Locale,
} from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

// Pillars with enough real source material to support a full page instead
// of the generic ComingSoonPage stub below. All five current pillars are
// covered; the stub stays as the fallback for any pillar added to
// content/site.ts later, until it gets its own detail component.
const FULL_PAGE_SLUGS: Record<string, (locale: Locale) => ReactNode> = {
  "children-education": (locale) => <ChildrenEducationDetail locale={locale} />,
  "livelihood-farming": (locale) => <LivelihoodFarmingDetail locale={locale} />,
  "tribal-coastal-communities": (locale) => (
    <TribalCoastalDetail locale={locale} />
  ),
  "community-care-relief": (locale) => (
    <CommunityCareReliefDetail locale={locale} />
  ),
  environment: (locale) => <EnvironmentDetail locale={locale} />,
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getDictionary(locale).pillars.map((pillar) => ({
      locale,
      slug: pillar.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const pillar = getDictionary(locale).pillars.find((p) => p.slug === slug);
  if (!pillar) return {};
  return {
    title: pillar.title,
    description: pillar.summary,
    alternates: pageAlternates(locale, `/our-work/${slug}`),
    // Pillars in FULL_PAGE_SLUGS have a full real page (see WorkPillarPage
    // below); the rest still use the ComingSoonPage stub, so keep those out
    // of search results until they have real content too.
    ...(!(slug in FULL_PAGE_SLUGS) && {
      robots: { index: false, follow: true },
    }),
  };
}

export default async function WorkPillarPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pillars, stubs, pageHeaders, img } = getDictionary(locale);
  const pillar = pillars.find((p) => p.slug === slug);
  if (!pillar) notFound();

  const renderFullPage = FULL_PAGE_SLUGS[slug];
  if (renderFullPage) {
    return (
      <>
        <JsonLd
          data={[
            breadcrumbJsonLd(site.url, locale, [
              { name: "Home", path: "" },
              { name: pageHeaders.ourWork.title, path: "/our-work" },
              { name: pillar.title, path: `/our-work/${slug}` },
            ]),
            webPageJsonLd(
              site.url,
              locale,
              `/our-work/${slug}`,
              pillar.title,
              pillar.summary
            ),
          ]}
        />
        {renderFullPage(locale)}
      </>
    );
  }

  return (
    <ComingSoonPage
      locale={locale}
      eyebrow={pageHeaders.ourWork.eyebrow}
      title={pillar.title}
      description={`${pillar.summary}${stubs.ourWorkSlugSuffix}`}
      image={img.pillars[pillar.slug]}
    />
  );
}
