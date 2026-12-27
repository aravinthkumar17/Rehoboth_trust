import type { MetadataRoute } from "next";
import { getStories } from "@/lib/stories";

const CANONICAL_URL = "https://rehobothtrust.org.in";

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

  return [...STATIC_ROUTES, ...storyRoutes].map((path) => ({
    url: `${CANONICAL_URL}${path}`,
    lastModified: new Date(),
  }));
}
