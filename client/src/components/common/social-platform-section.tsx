import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SocialPostCard } from "@/components/common/social-post-card";
import { ButtonLink } from "@/components/common/button-link";
import type { SocialPost, SocialPlatform } from "@/lib/social-feed";
import type { Dictionary } from "@/content/i18n";
import type { Locale } from "@/i18n/config";

/**
 * One platform's own section — YouTube, Instagram and Facebook are shown
 * separately rather than merged into a single mixed feed, each with its own
 * heading. The backend already caps each platform to its latest 6 posts, so
 * "preview" (home page, featured + compact layout) and "full" (/media page,
 * plain equal grid) show the same up-to-6 posts, just styled differently.
 */
export function SocialPlatformSection({
  platform,
  posts,
  content,
  locale,
  id,
  tone = "default",
  layout,
  viewAllHref,
}: {
  platform: SocialPlatform;
  posts: SocialPost[];
  content: Dictionary["socialFeed"];
  locale: Locale;
  id: string;
  tone?: "default" | "muted";
  layout: "preview" | "full";
  /** Shown as a "view all" button next to the heading when given (home preview only). */
  viewAllHref?: string;
}) {
  if (posts.length === 0) return null;

  const eyebrow = {
    youtube: content.platformYoutube,
    instagram: content.platformInstagram,
    facebook: content.platformFacebook,
  }[platform];
  const title = {
    youtube: content.youtubeTitle,
    instagram: content.instagramTitle,
    facebook: content.facebookTitle,
  }[platform];

  const items = layout === "preview" ? posts.slice(0, 6) : posts;
  const [lead, ...rest] = items;
  const showFeatured = layout === "preview";

  return (
    <Section id={id} tone={tone} ariaLabelledBy={`${id}-heading`}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading id={`${id}-heading`} eyebrow={eyebrow} title={title} />
        {viewAllHref && (
          <ButtonLink
            href={viewAllHref}
            variant="outline"
            size="sm"
            className="shrink-0"
          >
            {content.viewAll}
          </ButtonLink>
        )}
      </div>

      {showFeatured ? (
        <>
          {/* Mobile/tablet: a swipeable horizontal slider — stacking all 6
           * cards vertically made this section very tall on a phone. */}
          <div
            className="scrollbar-hide -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden"
            role="list"
          >
            {items.map((post) => (
              <div
                key={post.id}
                role="listitem"
                className="w-[78%] shrink-0 snap-start sm:w-[45%]"
              >
                <SocialPostCard
                  post={post}
                  content={content}
                  locale={locale}
                  variant="grid"
                />
              </div>
            ))}
          </div>
          {/* Desktop: featured lead card + a compact list beside it. */}
          <Stagger className="mt-10 hidden gap-6 lg:grid lg:grid-cols-5">
            <StaggerItem className="lg:col-span-3">
              <SocialPostCard
                post={lead}
                content={content}
                locale={locale}
                variant="featured"
              />
            </StaggerItem>
            {rest.length > 0 && (
              <div className="flex flex-col gap-4 lg:col-span-2">
                {rest.map((post) => (
                  <StaggerItem key={post.id}>
                    <SocialPostCard
                      post={post}
                      content={content}
                      locale={locale}
                      variant="compact"
                    />
                  </StaggerItem>
                ))}
              </div>
            )}
          </Stagger>
        </>
      ) : (
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((post) => (
            <StaggerItem key={post.id}>
              <SocialPostCard
                post={post}
                content={content}
                locale={locale}
                variant="grid"
              />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </Section>
  );
}
