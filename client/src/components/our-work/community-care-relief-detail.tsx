import Link from "next/link";
import {
  ArrowUpRight,
  HandHeart,
  Soup,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { PageHero } from "@/components/common/page-hero";
import { ButtonLink } from "@/components/common/button-link";
import { SafeImage } from "@/components/common/safe-image";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { DonateBand } from "@/components/home/donate-band";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

const ICONS: Record<string, LucideIcon> = { Users, Soup, HandHeart };

/**
 * A full page for the Community Care & Relief pillar — built from the
 * pillar's own summary/tags plus the real "Christmas 2026" news item,
 * which is directly about this pillar's "Christmas fellowship ... in
 * Katpadi" tag. No featuredStory ties to this pillar (it's about Pulicat's
 * Irula colony, already used on the Tribal & Coastal Communities and
 * Children & Education pages), so it's deliberately not reused here.
 */
export function CommunityCareReliefDetail({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const { pillars, pageHeaders, img, news, communityCareReliefPage, common } =
    getDictionary(locale);
  const pillar = pillars.find((p) => p.slug === "community-care-relief");
  const christmasNews = news.find((item) => item.slug === "christmas-2026");

  if (!pillar) return null;

  return (
    <>
      <PageHero
        id="community-care-heading"
        eyebrow={pageHeaders.ourWork.eyebrow}
        title={pillar.title}
        description={pillar.summary}
        image={img.pillars[pillar.slug]}
      />

      <Section ariaLabelledBy="approach-heading">
        <SectionHeading
          id="approach-heading"
          eyebrow={communityCareReliefPage.approachEyebrow}
          title={communityCareReliefPage.approachTitle}
        />
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-3">
          {communityCareReliefPage.programs.map((program) => {
            const Icon = ICONS[program.icon] ?? Users;
            return (
              <StaggerItem key={program.title}>
                <div className="border-navy-900/10 bg-card h-full rounded-2xl border p-6 shadow-[var(--shadow-soft)]">
                  <span className="bg-navy-800 text-gold-300 flex size-11 items-center justify-center rounded-full">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-heading text-navy-900 mt-5 text-lg font-semibold">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Section>

      {christmasNews && (
        <Section tone="muted" ariaLabelledBy="christmas-news-heading">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[var(--shadow-soft)]">
              <SafeImage
                src={christmasNews.image}
                alt=""
                placeholderLabel={christmasNews.title}
                placeholderTone="gold"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <SectionHeading
                id="christmas-news-heading"
                eyebrow={communityCareReliefPage.newsEyebrow}
                title={christmasNews.title}
              />
              <p className="text-muted-foreground mt-4 text-base leading-relaxed">
                {christmasNews.excerpt}
              </p>
              <Link
                href={localeHref(locale, "/media")}
                className="text-navy-700 hover:text-gold-600 mt-6 inline-flex items-center gap-1.5 text-sm font-semibold"
              >
                {common.allNews}
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Section>
      )}

      <Section ariaLabelledBy="relief-cta-heading">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            id="relief-cta-heading"
            eyebrow={communityCareReliefPage.ctaEyebrow}
            title={communityCareReliefPage.ctaTitle}
            description={communityCareReliefPage.ctaDescription}
            align="center"
            className="mx-auto"
          />
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={localeHref(locale, "/get-involved")}
              variant="primary"
              size="lg"
            >
              {communityCareReliefPage.ctaButton}
            </ButtonLink>
          </div>
        </div>
      </Section>

      <DonateBand locale={locale} />
    </>
  );
}
