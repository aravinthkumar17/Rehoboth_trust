import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/common/coming-soon";
import { PageHero } from "@/components/common/page-hero";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { ButtonLink } from "@/components/common/button-link";
import { SafeImage } from "@/components/common/safe-image";
import { JsonLd } from "@/components/common/json-ld";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";
import { DonateBand } from "@/components/home/donate-band";
import { StoryCard } from "@/components/stories/story-card";
import { getDictionary } from "@/content/i18n";
import { site } from "@/content/site";
import {
  isLocale,
  defaultLocale,
  localeHref,
  pageAlternates,
} from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { getStories } from "@/lib/stories";

const PATH = "/stories";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { stubs, storiesPage } = getDictionary(locale);
  const stories = await getStories();
  const hasStories = stories.length > 0;

  return {
    title: stubs.stories.title,
    description: hasStories
      ? storiesPage.description
      : stubs.stories.description,
    alternates: pageAlternates(locale, PATH),
    // Real stories go live once something is published in admin; until
    // then this is a permanent stub (see ComingSoonPage below) and stays
    // out of search results.
    ...(!hasStories && { robots: { index: false, follow: true } }),
  };
}

export default async function StoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { stubs, storiesPage, img } = getDictionary(locale);
  const stories = await getStories();

  if (stories.length === 0) {
    return (
      <ComingSoonPage
        locale={locale}
        eyebrow={stubs.stories.eyebrow}
        title={stubs.stories.title}
        description={stubs.stories.description}
        image={img.featuredStory}
      />
    );
  }

  const [featured, ...rest] = [...stories].sort((a, b) =>
    a.featured === b.featured ? 0 : a.featured ? -1 : 1
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: stubs.stories.title, path: PATH },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            PATH,
            stubs.stories.title,
            storiesPage.description
          ),
        ]}
      />
      <PageHero
        id="stories-heading"
        eyebrow={stubs.stories.eyebrow}
        title={stubs.stories.title}
        description={storiesPage.description}
        image={featured.images[0] ?? img.featuredStory}
      />

      <Section ariaLabelledBy="featured-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[var(--shadow-lifted)]">
              <Parallax strength={40}>
                <SafeImage
                  src={featured.images[0]}
                  alt=""
                  placeholderLabel={featured.title}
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
              id="featured-heading"
              eyebrow={storiesPage.featuredBadge}
              title={featured.title}
            />
            <p className="text-muted-foreground mt-6 text-base leading-relaxed sm:text-lg">
              {featured.excerpt}
            </p>
            <div className="mt-8">
              <ButtonLink
                href={localeHref(locale, `/stories/${featured.slug}`)}
                variant="primary"
              >
                {storiesPage.readStory}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      {rest.length > 0 && (
        <Section tone="muted">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((story) => (
              <StaggerItem key={story._id}>
                <StoryCard story={story} locale={locale} />
              </StaggerItem>
            ))}
          </Stagger>
        </Section>
      )}

      <DonateBand locale={locale} />
    </>
  );
}
