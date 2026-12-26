import {
  ExternalLink,
  Image as ImageIcon,
  Newspaper,
  Play,
  PlayCircle,
} from "lucide-react";
import { SafeImage } from "@/components/common/safe-image";
import { cn } from "@/lib/utils";
import type { SocialPost } from "@/lib/social-feed";
import type { Dictionary } from "@/content/i18n";
import type { Locale } from "@/i18n/config";

// lucide-react dropped trademarked brand glyphs (see social-icons.tsx), so
// each platform gets a generic icon + its name as text instead of a logo.
const PLATFORM_ICON = {
  youtube: PlayCircle,
  instagram: ImageIcon,
  facebook: Newspaper,
} as const;

function formatPostDate(iso: string, locale: Locale) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(locale === "ta" ? "ta-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function SocialPostCard({
  post,
  content,
  locale,
  variant = "grid",
}: {
  post: SocialPost;
  content: Dictionary["socialFeed"];
  locale: Locale;
  /** "grid" (default, used on /media), "featured" (larger lead card) or
   * "compact" (small horizontal list item, used beside a featured card). */
  variant?: "grid" | "featured" | "compact";
}) {
  const Icon = PLATFORM_ICON[post.platform];
  const platformLabel = {
    youtube: content.platformYoutube,
    instagram: content.platformInstagram,
    facebook: content.platformFacebook,
  }[post.platform];
  const viewOnLabel = {
    youtube: content.viewOnYoutube,
    instagram: content.viewOnInstagram,
    facebook: content.viewOnFacebook,
  }[post.platform];
  const postedOn = formatPostDate(post.publishedAt, locale);

  if (variant === "compact") {
    return (
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-visible:ring-gold-500 group border-navy-900/10 bg-card flex items-center gap-4 rounded-xl border p-3 shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-lifted)] focus-visible:-translate-y-0.5 focus-visible:ring-3 focus-visible:outline-none"
      >
        <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
          <SafeImage
            src={post.thumbnail}
            alt=""
            placeholderLabel={post.title || platformLabel}
            placeholderTone="gold"
            fill
            sizes="80px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {post.platform === "youtube" && (
            <span className="bg-navy-900/20 absolute inset-0 flex items-center justify-center">
              <Play
                className="fill-cream text-cream size-5 drop-shadow"
                aria-hidden
              />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-gold-600 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase">
            <Icon className="size-3" aria-hidden />
            {platformLabel}
            {postedOn && (
              <span className="text-muted-foreground font-normal normal-case">
                · {postedOn}
              </span>
            )}
          </div>
          <p className="text-navy-900 mt-1 line-clamp-2 text-sm leading-snug font-medium">
            {post.title || viewOnLabel}
          </p>
        </div>
      </a>
    );
  }

  const featured = variant === "featured";

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "focus-visible:ring-gold-500 group border-navy-900/10 bg-card block h-full overflow-hidden rounded-2xl border shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lifted)] focus-visible:-translate-y-1 focus-visible:ring-3 focus-visible:outline-none"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          featured ? "aspect-[16/9]" : "aspect-[16/10]"
        )}
      >
        <SafeImage
          src={post.thumbnail}
          alt=""
          placeholderLabel={post.title || platformLabel}
          placeholderTone="gold"
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 60vw, 100vw"
              : "(min-width: 640px) 33vw, 100vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="bg-navy-900/70 text-cream absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-sm">
          <Icon className="size-3.5" aria-hidden />
          {platformLabel}
        </span>
        {post.platform === "youtube" && (
          <span className="bg-navy-900/10 group-hover:bg-navy-900/20 absolute inset-0 flex items-center justify-center transition-colors duration-300">
            <span className="bg-cream/90 text-navy-900 flex size-14 items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-0.5 size-6 fill-current" aria-hidden />
            </span>
          </span>
        )}
      </div>
      <div className={featured ? "p-6" : "p-5"}>
        {postedOn && (
          <time
            dateTime={post.publishedAt}
            className="text-muted-foreground text-xs font-semibold"
          >
            {postedOn}
          </time>
        )}
        {post.title && (
          <p
            className={cn(
              "text-navy-900 mt-2 leading-relaxed font-medium",
              featured ? "line-clamp-3 text-lg" : "line-clamp-3 text-sm"
            )}
          >
            {post.title}
          </p>
        )}
        <p className="text-muted-foreground mt-3 flex items-center gap-1 text-xs font-semibold">
          {viewOnLabel}
          <ExternalLink className="size-3" aria-hidden />
          <span className="sr-only">
            {locale === "ta"
              ? "(புதிய தாவலில் திறக்கும்)"
              : "(opens in a new tab)"}
          </span>
        </p>
      </div>
    </a>
  );
}
