import type { Metadata } from "next";
import { PageHero } from "@/components/common/page-hero";
import { SocialIcons } from "@/components/common/social-icons";
import { SocialPlatformSection } from "@/components/common/social-platform-section";
import { ComingSoonPage } from "@/components/common/coming-soon";
import { DonateBand } from "@/components/home/donate-band";
import { JsonLd } from "@/components/common/json-ld";
import { getSocialFeed } from "@/lib/social-feed";
import type { SocialPlatform } from "@/lib/social-feed";
import { getContent } from "@/content/dynamic";
import { isLocale, defaultLocale, pageAlternates } from "@/i18n/config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const PLATFORM_ORDER: SocialPlatform[] = ["youtube", "instagram", "facebook"];
const PATH = "/media";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { stubs, socialFeed } = await getContent(locale);
  const posts = await getSocialFeed();
  const alternates = pageAlternates(locale, PATH);
  return posts.length > 0
    ? {
        title: socialFeed.title,
        description: socialFeed.description,
        alternates,
      }
    : {
        title: stubs.media.title,
        description: stubs.media.description,
        alternates,
        // No live social posts yet — keep this out of search results
        // until the feed has real content (see ComingSoonPage below).
        robots: { index: false, follow: true },
      };
}

export default async function MediaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const [posts, { stubs, socialFeed, social, img, site }] = await Promise.all([
    getSocialFeed(),
    getContent(locale),
  ]);

  if (posts.length === 0) {
    return (
      <ComingSoonPage
        locale={locale}
        eyebrow={stubs.media.eyebrow}
        title={stubs.media.title}
        description={stubs.media.description}
        image={img.news.vbs2023}
      />
    );
  }

  const postsCount =
    posts.length === 1
      ? socialFeed.postsCountOne
      : socialFeed.postsCountOtherTemplate.replace(
          "{count}",
          String(posts.length)
        );
  const present = PLATFORM_ORDER.filter((platform) =>
    posts.some((post) => post.platform === platform)
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(site.url, locale, [
            { name: "Home", path: "" },
            { name: socialFeed.title, path: PATH },
          ]),
          webPageJsonLd(
            site.url,
            locale,
            PATH,
            socialFeed.title,
            socialFeed.description
          ),
        ]}
      />
      <PageHero
        id="media-heading"
        eyebrow={socialFeed.eyebrow}
        title={socialFeed.title}
        description={socialFeed.description}
        image={img.news.vbs2023}
      />
      <div className="container-site flex flex-col gap-4 pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-sm font-semibold">
          {postsCount}
        </p>
        {social.length > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-navy-900 text-xs font-semibold tracking-wide uppercase">
              {socialFeed.followUs}
            </span>
            <SocialIcons links={social} className="gap-2" />
          </div>
        )}
      </div>
      {present.map((platform, index) => (
        <SocialPlatformSection
          key={platform}
          platform={platform}
          posts={posts.filter((post) => post.platform === platform)}
          content={socialFeed}
          locale={locale}
          id={`${platform}-feed`}
          tone={index % 2 === 1 ? "muted" : "default"}
          layout="full"
        />
      ))}
      <DonateBand locale={locale} />
    </>
  );
}
