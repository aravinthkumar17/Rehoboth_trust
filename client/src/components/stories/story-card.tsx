import Link from "next/link";
import { MapPin } from "lucide-react";
import { SafeImage } from "@/components/common/safe-image";
import { getDictionary } from "@/content/i18n";
import { localeHref, type Locale } from "@/i18n/config";
import type { PublicStory } from "@/lib/stories";

export function StoryCard({
  story,
  locale,
}: {
  story: PublicStory;
  locale: Locale;
}) {
  const { storiesPage } = getDictionary(locale);

  return (
    <Link
      href={localeHref(locale, `/stories/${story.slug}`)}
      className="focus-visible:ring-gold-500 group border-navy-900/10 bg-card block overflow-hidden rounded-2xl border shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lifted)] focus-visible:-translate-y-1 focus-visible:ring-3 focus-visible:outline-none"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <SafeImage
          src={story.images[0]}
          alt=""
          placeholderLabel={story.title}
          placeholderTone="gold"
          fill
          sizes="(min-width: 640px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {story.location && (
          <span className="bg-navy-950/70 text-cream absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm">
            <MapPin className="size-3" aria-hidden />
            {story.location}
          </span>
        )}
      </div>
      <div className="p-5">
        {story.publishedAt && (
          <time
            dateTime={story.publishedAt}
            className="text-gold-600 text-xs font-semibold tracking-wide uppercase"
          >
            {new Date(story.publishedAt).toLocaleDateString(
              locale === "ta" ? "ta-IN" : "en-IN",
              { day: "numeric", month: "long", year: "numeric" }
            )}
          </time>
        )}
        <h3 className="font-heading text-navy-900 mt-2 text-lg font-semibold">
          {story.title}
        </h3>
        <p className="text-muted-foreground mt-1 line-clamp-2 text-sm leading-relaxed">
          {story.excerpt}
        </p>
        <span className="text-navy-700 group-hover:text-gold-600 mt-3 inline-block text-sm font-semibold">
          {storiesPage.readStory} &rarr;
        </span>
      </div>
    </Link>
  );
}
