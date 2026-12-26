import { Fish, Mountain, Scale, type LucideIcon } from "lucide-react";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { PageHero } from "@/components/common/page-hero";
import { ButtonLink } from "@/components/common/button-link";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { FeaturedStory } from "@/components/home/featured-story";
import { DonateBand } from "@/components/home/donate-band";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

const ICONS: Record<string, LucideIcon> = { Mountain, Scale, Fish };

/**
 * A full page for the Tribal & Coastal Communities pillar — built from the
 * pillar's own summary/tags plus the home page's featuredStory, which is
 * directly about the Irula Scheduled Tribe's Pulicat/Lighthouse Kuppam
 * colony named in this pillar's own summary. No news item ties to this
 * pillar yet, so (like LivelihoodFarmingDetail) there's no news spotlight.
 */
export function TribalCoastalDetail({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const { pillars, pageHeaders, img, tribalCoastalPage } =
    getDictionary(locale);
  const pillar = pillars.find((p) => p.slug === "tribal-coastal-communities");

  if (!pillar) return null;

  return (
    <>
      <PageHero
        id="tribal-coastal-heading"
        eyebrow={pageHeaders.ourWork.eyebrow}
        title={pillar.title}
        description={pillar.summary}
        image={img.pillars[pillar.slug]}
      />

      <Section ariaLabelledBy="approach-heading">
        <SectionHeading
          id="approach-heading"
          eyebrow={tribalCoastalPage.approachEyebrow}
          title={tribalCoastalPage.approachTitle}
        />
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-3">
          {tribalCoastalPage.programs.map((program) => {
            const Icon = ICONS[program.icon] ?? Mountain;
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

      <Section tone="muted" ariaLabelledBy="tribal-cta-heading">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            id="tribal-cta-heading"
            eyebrow={tribalCoastalPage.ctaEyebrow}
            title={tribalCoastalPage.ctaTitle}
            description={tribalCoastalPage.ctaDescription}
            align="center"
            className="mx-auto"
          />
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={localeHref(locale, "/get-involved")}
              variant="primary"
              size="lg"
            >
              {tribalCoastalPage.ctaButton}
            </ButtonLink>
          </div>
        </div>
      </Section>

      <DonateBand locale={locale} />
    </>
  );
}
