import { Section } from "@/components/common/section";
import { PageHero } from "@/components/common/page-hero";
import { DonateBand } from "@/components/home/donate-band";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, type Locale } from "@/i18n/config";

export function ComingSoonPage({
  eyebrow,
  title,
  description,
  image,
  locale = defaultLocale,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  locale?: Locale;
}) {
  const { common, img } = getDictionary(locale);
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        image={image ?? img.heroBg}
      />
      <Section>
        <p className="bg-navy-900/5 text-navy-800 inline-flex rounded-full px-4 py-1.5 text-sm font-medium">
          {common.comingSoonBadge}
        </p>
      </Section>
      <DonateBand locale={locale} />
    </>
  );
}
