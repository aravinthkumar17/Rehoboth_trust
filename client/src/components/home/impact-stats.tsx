import { Section } from "@/components/common/section";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { getContent } from "@/content/dynamic";
import { defaultLocale, type Locale } from "@/i18n/config";

export async function ImpactStats({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const { site, stats, common } = await getContent(locale);
  const yearsOfMinistry = new Date().getFullYear() - site.since;

  return (
    <Section
      tone="dark"
      ariaLabelledBy="impact-heading"
      className="py-14 sm:py-16"
    >
      <h2 id="impact-heading" className="sr-only">
        {common.ourImpactSr}
      </h2>
      <Stagger className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <StaggerItem key={stat.label} className="text-center">
            <CountUp
              value={stat.value ?? yearsOfMinistry}
              suffix={stat.suffix}
              className="font-heading text-gold-300 block text-4xl font-bold sm:text-5xl"
            />
            <p className="text-cream/80 mt-2 text-sm font-medium sm:text-base">
              {stat.label}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
