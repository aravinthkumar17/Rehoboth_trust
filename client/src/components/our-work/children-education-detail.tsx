import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Church,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { PageHero } from "@/components/common/page-hero";
import { ButtonLink } from "@/components/common/button-link";
import { SafeImage } from "@/components/common/safe-image";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { FeaturedStory } from "@/components/home/featured-story";
import { DonateBand } from "@/components/home/donate-band";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

const ICONS: Record<string, LucideIcon> = { Church, BookOpen, Building2 };

/**
 * A full page for the Children & Education pillar — the only one of the
 * five with enough real source material (summary + the Pulicat
 * tuition-centre plan in featuredStory + a dated news item) to support
 * more than the generic ComingSoonPage. See childrenEducationPage in
 * content/site.ts for why only this pillar gets this treatment.
 */
export function ChildrenEducationDetail({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const { pillars, pageHeaders, img, news, childrenEducationPage, common } =
    getDictionary(locale);
  const pillar = pillars.find((p) => p.slug === "children-education");
  const vbsNews = news.find((item) => item.slug === "vbs-2023");

  if (!pillar) return null;

  return (
    <>
      <PageHero
        id="children-education-heading"
        eyebrow={pageHeaders.ourWork.eyebrow}
        title={pillar.title}
        description={pillar.summary}
        image={img.pillars[pillar.slug]}
      />

      <Section ariaLabelledBy="approach-heading">
        <SectionHeading
          id="approach-heading"
          eyebrow={childrenEducationPage.approachEyebrow}
          title={childrenEducationPage.approachTitle}
        />
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-3">
          {childrenEducationPage.programs.map((program) => {
            const Icon = ICONS[program.icon] ?? BookOpen;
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

      <div className="bg-navy-50">
        <FeaturedStory locale={locale} />
      </div>

      {vbsNews && (
        <Section ariaLabelledBy="vbs-news-heading">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] lg:order-2">
              <SafeImage
                src={vbsNews.image}
                alt=""
                placeholderLabel={vbsNews.title}
                placeholderTone="gold"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="lg:order-1">
              <SectionHeading
                id="vbs-news-heading"
                eyebrow={childrenEducationPage.newsEyebrow}
                title={vbsNews.title}
              />
              <p className="text-muted-foreground mt-4 text-base leading-relaxed">
                {vbsNews.excerpt}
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

      <Section tone="muted" ariaLabelledBy="sponsor-cta-heading">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            id="sponsor-cta-heading"
            eyebrow={childrenEducationPage.sponsorCtaEyebrow}
            title={childrenEducationPage.sponsorCtaTitle}
            description={childrenEducationPage.sponsorCtaDescription}
            align="center"
            className="mx-auto"
          />
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={localeHref(locale, "/get-involved")}
              variant="primary"
              size="lg"
            >
              {childrenEducationPage.sponsorCtaButton}
            </ButtonLink>
          </div>
        </div>
      </Section>

      <DonateBand locale={locale} />
    </>
  );
}
