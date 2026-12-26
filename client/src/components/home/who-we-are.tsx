import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/common/section";
import { Reveal } from "@/components/motion/reveal";
import { SafeImage } from "@/components/common/safe-image";
import { getContent } from "@/content/dynamic";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

export async function WhoWeAre({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const { site, founder, common, img } = await getContent(locale);
  return (
    <Section ariaLabelledBy="who-we-are-heading">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="who-we-are-heading"
            className="font-heading text-navy-900 text-3xl font-bold text-balance sm:text-4xl"
          >
            {site.heroTagline}
          </h2>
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
            <p>
              {common.whoWeAreLedBy} {founder.name}, {founder.title}.{" "}
              {founder.summary}
            </p>
          </div>
          <blockquote className="border-gold-500 text-navy-900 mt-8 border-l-4 pl-5 italic">
            <p className="font-heading text-xl font-medium text-balance sm:text-2xl">
              &ldquo;{site.verse.text}&rdquo;
            </p>
            <cite className="text-gold-600 mt-3 block text-sm font-semibold not-italic">
              {site.verse.reference}
            </cite>
          </blockquote>
          <Link
            href={localeHref(locale, "/about")}
            className="text-navy-700 hover:text-gold-600 mt-6 inline-flex items-center gap-1 text-sm font-semibold"
          >
            {common.ourStory}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
