import { Briefcase, Handshake, Sprout, type LucideIcon } from "lucide-react";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { PageHero } from "@/components/common/page-hero";
import { ButtonLink } from "@/components/common/button-link";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { DonateBand } from "@/components/home/donate-band";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

const ICONS: Record<string, LucideIcon> = { Sprout, Briefcase, Handshake };

/**
 * A full page for the Livelihood & Farming pillar — built from the real
 * source material already in content/site.ts (the pillar's own
 * summary/tags for the Healthy Wealthy Project). No featuredStory or news
 * item ties specifically to this pillar yet, so this page is narrower than
 * ChildrenEducationDetail — it doesn't invent a story section to match.
 */
export function LivelihoodFarmingDetail({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const { pillars, pageHeaders, img, livelihoodFarmingPage } =
    getDictionary(locale);
  const pillar = pillars.find((p) => p.slug === "livelihood-farming");

  if (!pillar) return null;

  return (
    <>
      <PageHero
        id="livelihood-farming-heading"
        eyebrow={pageHeaders.ourWork.eyebrow}
        title={pillar.title}
        description={pillar.summary}
        image={img.pillars[pillar.slug]}
      />

      <Section ariaLabelledBy="approach-heading">
        <SectionHeading
          id="approach-heading"
          eyebrow={livelihoodFarmingPage.approachEyebrow}
          title={livelihoodFarmingPage.approachTitle}
        />
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-3">
          {livelihoodFarmingPage.programs.map((program) => {
            const Icon = ICONS[program.icon] ?? Sprout;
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

      <Section tone="muted" ariaLabelledBy="partner-cta-heading">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            id="partner-cta-heading"
            eyebrow={livelihoodFarmingPage.ctaEyebrow}
            title={livelihoodFarmingPage.ctaTitle}
            description={livelihoodFarmingPage.ctaDescription}
            align="center"
            className="mx-auto"
          />
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={localeHref(locale, "/get-involved")}
              variant="primary"
              size="lg"
            >
              {livelihoodFarmingPage.ctaButton}
            </ButtonLink>
          </div>
        </div>
      </Section>

      <DonateBand locale={locale} />
    </>
  );
}
