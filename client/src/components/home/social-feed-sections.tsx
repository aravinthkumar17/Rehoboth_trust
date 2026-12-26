import { SocialPlatformSection } from "@/components/common/social-platform-section";
import { getSocialFeed } from "@/lib/social-feed";
import type { SocialPlatform } from "@/lib/social-feed";
import { getContent } from "@/content/dynamic";
import { defaultLocale, localeHref, type Locale } from "@/i18n/config";

const PLATFORM_ORDER: SocialPlatform[] = ["youtube", "instagram", "facebook"];

/**
 * YouTube, Instagram and Facebook each get their own section on the home
 * page (rather than one merged feed) — every section quietly skips itself
 * if that platform has no posts yet (not configured, or briefly empty).
 */
export async function SocialFeedSections({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const [posts, { socialFeed }] = await Promise.all([
    getSocialFeed(),
    getContent(locale),
  ]);

  if (posts.length === 0) return null;

  const present = PLATFORM_ORDER.filter((platform) =>
    posts.some((post) => post.platform === platform)
  );

  return (
    <>
      {present.map((platform, index) => (
        <SocialPlatformSection
          key={platform}
          platform={platform}
          posts={posts.filter((post) => post.platform === platform)}
          content={socialFeed}
          locale={locale}
          id={`${platform}-feed`}
          tone={index % 2 === 1 ? "muted" : "default"}
          layout="preview"
          viewAllHref={`${localeHref(locale, "/media")}#${platform}-feed`}
        />
      ))}
    </>
  );
}
