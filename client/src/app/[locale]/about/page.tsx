import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { PageHero } from "@/components/common/page-hero";
import { ButtonLink } from "@/components/common/button-link";
import { SafeImage } from "@/components/common/safe-image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Journey } from "@/components/home/journey";
import { TrustStrip } from "@/components/home/trust-strip";
import { JsonLd } from "@/components/common/json-ld";
import { getContent } from "@/content/dynamic";
import {
  isLocale,
  defaultLocale,
  localeHref,
  pageAlternates,
} from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const PATH = "/about";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { pageHeaders } = await getContent(locale);
  return {
    title: pageHeaders.about.title,
    description: pageHeaders.about.description,
    alternates: pageAlternates(locale, PATH),
    openGraph: {
      title: pageHeaders.about.title,
      description: pageHeaders.about.description,
    },
    twitter: {
      title: pageHeaders.about.title,
      description: pageHeaders.about.description,
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const {
    pageHeaders,
    aboutPage,
    site,
    founder,
    img,
    pillars,
    pillarLinks,
    common,
  } = await getContent(locale);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: pageHeaders.about.title, path: PATH },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            PATH,
            pageHeaders.about.title,
            pageHeaders.about.description
          ),
        ]}
      />
      <PageHero
        eyebrow={pageHeaders.about.eyebrow}
        title={pageHeaders.about.title}
        description={pageHeaders.about.description}
        image={img.founderPortrait}
      />

      <Section ariaLabelledBy="founder-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="founder-heading"
              eyebrow={aboutPage.founderEyebrow}
              title={founder.name}
            />
            <p className="text-gold-600 mt-1 text-sm font-semibold">
              {founder.title}
            </p>
            <div className="border-navy-900/10 relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-2xl border shadow-[var(--shadow-soft)]">
              <SafeImage
                src={img.founderPortrait}
                alt={founder.name}
                placeholderLabel={founder.name}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="text-muted-foreground space-y-5 text-base leading-relaxed sm:text-lg">
              <p>{site.description}</p>
              <p>{founder.summary}</p>
            </div>
            <blockquote className="border-gold-500 text-navy-900 mt-8 border-l-4 pl-5 italic">
              <p className="font-heading text-xl font-medium text-balance sm:text-2xl">
                &ldquo;{site.verse.text}&rdquo;
              </p>
              <cite className="text-gold-600 mt-3 block text-sm font-semibold not-italic">
                {site.verse.reference}
              </cite>
            </blockquote>
          </Reveal>
        </div>
      </Section>

      <Journey locale={locale} />

      <Section ariaLabelledBy="about-pillars-heading">
        <SectionHeading
          id="about-pillars-heading"
          eyebrow={aboutPage.pillarsEyebrow}
          title={pageHeaders.ourWork.title}
          description={aboutPage.pillarsDescription}
        />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.slug}>
              <Link
                href={localeHref(
                  locale,
                  pillarLinks.find((p) => p.href.endsWith(pillar.slug))?.href ??
                    "/our-work"
                )}
                className="group border-navy-900/10 bg-card focus-visible:ring-gold-500 flex h-full flex-col rounded-2xl border p-6 shadow-sm transition-shadow duration-300 ease-out hover:shadow-[var(--shadow-lifted)] focus-visible:ring-3 focus-visible:outline-none"
              >
                <h3 className="font-heading text-navy-900 text-lg font-semibold">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
                  {pillar.summary}
                </p>
                <span className="text-navy-700 group-hover:text-gold-600 mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                  {aboutPage.pillarsCta}
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <TrustStrip locale={locale} />

      <Section tone="dark" ariaLabelledBy="about-cta-heading">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            id="about-cta-heading"
            title={aboutPage.ctaTitle}
            description={aboutPage.ctaDescription}
            align="center"
            tone="inverted"
            className="mx-auto"
          />
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink
              href={localeHref(locale, "/donate")}
              variant="donate"
              size="lg"
            >
              {common.donateNow}
            </ButtonLink>
            <ButtonLink
              href={localeHref(locale, "/get-involved")}
              variant="light-on-dark"
              size="lg"
            >
              {aboutPage.ctaGetInvolved}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
