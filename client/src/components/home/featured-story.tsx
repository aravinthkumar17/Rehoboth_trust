import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";
import { SafeImage } from "@/components/common/safe-image";
import { ButtonLink } from "@/components/common/button-link";
import { getDictionary } from "@/content/i18n";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

export function FeaturedStory({ locale = defaultLocale }: { locale?: Locale }) {
  const { featuredStory, img, common } = getDictionary(locale);
  return (
    <Section ariaLabelledBy="featured-story-heading">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div
            aria-hidden
            className="bg-gold-200 absolute -top-6 -left-6 hidden size-32 rounded-3xl sm:block"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[var(--shadow-lifted)]">
            <Parallax strength={40}>
              <SafeImage
                src={img.featuredStory}
                alt=""
                placeholderLabel={`Featured story — ${featuredStory.place}`}
                placeholderTone="gold"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Parallax>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading
            id="featured-story-heading"
            eyebrow={`${common.featuredStoryEyebrow} · ${featuredStory.place}`}
            title={featuredStory.title}
          />
          <p className="text-muted-foreground mt-6 text-base leading-relaxed sm:text-lg">
            {featuredStory.summary}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={localeHref(locale, "/donate")} variant="donate">
              {common.donate}
            </ButtonLink>
            <ButtonLink
              href={localeHref(locale, featuredStory.ctaHref)}
              variant="outline"
            >
              {common.moreStories}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
