import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locales } from "@/i18n/config";
import { getStories } from "@/lib/stories";

// Excludes /transparency: a permanent "coming soon" stub (no real content
// yet) and marked `robots: { index: false }` in its own metadata, so it
// must not be listed here either. All five /our-work/[slug] pillar pages
// have real content now (see FULL_PAGE_SLUGS in
// app/[locale]/our-work/[slug]/page.tsx) and are indexable, so they're all
// listed. /stories and each /stories/[slug] are included only once a story
// is actually published (see lib/stories.ts) — same noindex-until-real-
// content logic as the pillar pages. /media is included even though it can
// fall back to a stub — that state is transient and resolves itself once
// the live social feed has posts.
const STATIC_ROUTES = [
  "",
  "/about",
  "/our-work",
  "/our-work/children-education",
  "/our-work/livelihood-farming",
  "/our-work/tribal-coastal-communities",
  "/our-work/community-care-relief",
  "/our-work/environment",
  "/media",
  "/get-involved",
  "/contact",
  "/donate",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getStories();
  const storyRoutes =
    stories.length > 0
      ? ["/stories", ...stories.map((story) => `/stories/${story.slug}`)]
      : [];

  return locales.flatMap((locale) =>
    [...STATIC_ROUTES, ...storyRoutes].map((path) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified: new Date(),
    }))
  );
}
