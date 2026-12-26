import { ShieldCheck, Sprout, TreePine, type LucideIcon } from "lucide-react";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { PageHero } from "@/components/common/page-hero";
import { ButtonLink } from "@/components/common/button-link";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { DonateBand } from "@/components/home/donate-band";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

const ICONS: Record<string, LucideIcon> = { TreePine, Sprout, ShieldCheck };

/**
 * A full page for the Environment pillar — built from the pillar's own
 * summary/tags only (the tree plantation programme). No featuredStory or
 * news item ties to this pillar yet, so (like LivelihoodFarmingDetail)
 * there's no "from the field" section to invent.
 */
export function EnvironmentDetail({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const { pillars, pageHeaders, img, environmentPage } = getDictionary(locale);
  const pillar = pillars.find((p) => p.slug === "environment");

  if (!pillar) return null;

  return (
    <>
      <PageHero
        id="environment-heading"
        eyebrow={pageHeaders.ourWork.eyebrow}
        title={pillar.title}
        description={pillar.summary}
        image={img.pillars[pillar.slug]}
      />

      <Section ariaLabelledBy="approach-heading">
        <SectionHeading
          id="approach-heading"
          eyebrow={environmentPage.approachEyebrow}
          title={environmentPage.approachTitle}
        />
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-3">
          {environmentPage.programs.map((program) => {
            const Icon = ICONS[program.icon] ?? TreePine;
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

      <Section tone="muted" ariaLabelledBy="environment-cta-heading">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            id="environment-cta-heading"
            eyebrow={environmentPage.ctaEyebrow}
            title={environmentPage.ctaTitle}
            description={environmentPage.ctaDescription}
            align="center"
            className="mx-auto"
          />
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href={localeHref(locale, "/get-involved")}
              variant="primary"
              size="lg"
            >
              {environmentPage.ctaButton}
            </ButtonLink>
          </div>
        </div>
      </Section>

      <DonateBand locale={locale} />
    </>
  );
}
