import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/common/section";
import { PageHero } from "@/components/common/page-hero";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SafeImage } from "@/components/common/safe-image";
import { DonateBand } from "@/components/home/donate-band";
import { JsonLd } from "@/components/common/json-ld";
import { getDictionary } from "@/content/i18n";
import { site } from "@/content/site";
import {
  isLocale,
  defaultLocale,
  localeHref,
  pageAlternates,
} from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const PATH = "/our-work";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pageHeaders } = getDictionary(locale);
  return {
    title: pageHeaders.ourWork.title,
    description: pageHeaders.ourWork.description,
    alternates: pageAlternates(locale, PATH),
    openGraph: {
      title: pageHeaders.ourWork.title,
      description: pageHeaders.ourWork.description,
    },
    twitter: {
      title: pageHeaders.ourWork.title,
      description: pageHeaders.ourWork.description,
    },
  };
}

export default async function OurWorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pillars, pillarLinks, img, pageHeaders } = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: pageHeaders.ourWork.title, path: PATH },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            PATH,
            pageHeaders.ourWork.title,
            pageHeaders.ourWork.description
          ),
        ]}
      />
      <PageHero
        eyebrow={pageHeaders.ourWork.eyebrow}
        title={pageHeaders.ourWork.title}
        description={pageHeaders.ourWork.description}
        image={img.heroBg}
      />
      <Section>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.slug}>
              <Link
                href={localeHref(
                  locale,
                  pillarLinks.find((p) => p.href.endsWith(pillar.slug))?.href ??
                    "/our-work"
                )}
                className="group focus-visible:ring-gold-500 relative flex h-full flex-col overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] transition-shadow duration-300 ease-out hover:shadow-[var(--shadow-lifted)] focus-visible:ring-3 focus-visible:outline-none"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-105">
                    <SafeImage
                      src={img.pillars[pillar.slug]}
                      alt=""
                      placeholderLabel={pillar.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    aria-hidden
                    className="from-navy-950/85 absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h2 className="font-heading text-cream text-xl font-semibold">
                      {pillar.title}
                    </h2>
                    <p className="text-cream/80 mt-1 line-clamp-2 text-sm">
                      {pillar.summary}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    className="text-cream absolute top-4 right-4 size-6 -translate-y-1 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                  />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <DonateBand locale={locale} />
    </>
  );
}
