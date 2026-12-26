import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { Section } from "@/components/common/section";
import { SafeImage } from "@/components/common/safe-image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { JsonLd } from "@/components/common/json-ld";
import { DonateBand } from "@/components/home/donate-band";
import { getDictionary } from "@/content/i18n";
import { site } from "@/content/site";
import {
  isLocale,
  defaultLocale,
  localeHref,
  pageAlternates,
} from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { getStoryBySlug } from "@/lib/stories";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const story = await getStoryBySlug(slug);
  if (!story) return {};

  return {
    title: story.title,
    description: story.excerpt,
    alternates: pageAlternates(locale, `/stories/${slug}`),
    openGraph: {
      title: story.title,
      description: story.excerpt,
      ...(story.images[0] && { images: [story.images[0]] }),
    },
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { stubs, storiesPage } = getDictionary(locale);
  const story = await getStoryBySlug(slug);
  if (!story) notFound();

  const paragraphs = story.body
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean);
  const galleryImages = story.images.slice(1);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: stubs.stories.title, path: "/stories" },
            { name: story.title, path: `/stories/${slug}` },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            `/stories/${slug}`,
            story.title,
            story.excerpt
          ),
        ]}
      />

      <section className="relative isolate flex min-h-[60dvh] items-end overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16">
        <SafeImage
          src={story.images[0]}
          alt=""
          placeholderLabel={story.title}
          placeholderShowCaption={false}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="from-navy-950/92 via-navy-950/60 to-navy-950/10 absolute inset-0 bg-gradient-to-t"
        />
        <div className="container-site relative z-10">
          <Reveal>
            {story.location && (
              <p className="text-gold-300 mb-3 inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide uppercase">
                <MapPin className="size-4" aria-hidden />
                {story.location}
              </p>
            )}
            <h1 className="font-heading text-cream text-3xl font-bold text-balance sm:text-4xl">
              {story.title}
            </h1>
            {story.publishedAt && (
              <p className="text-cream/70 mt-4 inline-flex items-center gap-1.5 text-sm">
                <Calendar className="size-4" aria-hidden />
                {storiesPage.publishedOn}{" "}
                {new Date(story.publishedAt).toLocaleDateString(
                  locale === "ta" ? "ta-IN" : "en-IN",
                  { day: "numeric", month: "long", year: "numeric" }
                )}
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <Link
              href={localeHref(locale, "/stories")}
              className="text-navy-700 hover:text-gold-600 inline-flex items-center gap-1.5 text-sm font-semibold"
            >
              <ArrowLeft className="size-4" aria-hidden />
              {storiesPage.backToStories}
            </Link>
          </Reveal>

          <div className="text-muted-foreground mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {galleryImages.length > 0 && (
            <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {galleryImages.map((src, index) => (
                <StaggerItem key={src || index}>
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <SafeImage
                      src={src}
                      alt=""
                      placeholderLabel={story.title}
                      placeholderTone="gold"
                      placeholderShowCaption={false}
                      fill
                      sizes="(min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </Section>

      <DonateBand locale={locale} />
    </>
  );
}
