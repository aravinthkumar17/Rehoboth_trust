import { XMLParser } from "fast-xml-parser";
import { env } from "../config/env.js";

export type SocialPlatform = "youtube" | "instagram" | "facebook";

export interface SocialPost {
  id: string;
  platform: SocialPlatform;
  url: string;
  title: string;
  thumbnail?: string;
  publishedAt: string;
}

// Each platform contributes at most this many posts — keeps every platform's
// own section to "the latest 6", and stops one very active platform (e.g.
// YouTube) from crowding the others out of a shared cap.
const POSTS_PER_PLATFORM = 6;
const MAX_POSTS = POSTS_PER_PLATFORM * 3;
const CACHE_TTL_MS = 10 * 60 * 1000;

function sortByRecent(posts: SocialPost[]): SocialPost[] {
  return [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

interface CacheEntry {
  key: string;
  expiresAt: number;
  posts: SocialPost[];
}

let cache: CacheEntry | null = null;

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "",
});

// No API key needed: every public YouTube channel publishes an Atom feed of
// its uploads at this URL. Cheaper and far less brittle than the quota-
// limited Data API for "just show the latest uploads".
async function fetchYoutubePosts(channelId: string): Promise<SocialPost[]> {
  if (!channelId) return [];

  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`
    );
    if (!res.ok) return [];

    const xml = await res.text();
    const parsed = xmlParser.parse(xml) as {
      feed?: { entry?: unknown };
    };
    const entries = parsed.feed?.entry;
    const list = Array.isArray(entries) ? entries : entries ? [entries] : [];

    const posts = list.flatMap((entry): SocialPost[] => {
      const e = entry as Record<string, unknown>;
      const videoId = e["yt:videoId"];
      const title = e.title;
      const published = e.published;
      if (typeof videoId !== "string" || typeof title !== "string") return [];

      const mediaGroup = e["media:group"] as
        { "media:thumbnail"?: { url?: string } } | undefined;
      const thumbnail = mediaGroup?.["media:thumbnail"]?.url;

      return [
        {
          id: `youtube-${videoId}`,
          platform: "youtube",
          url: `https://www.youtube.com/watch?v=${videoId}`,
          title,
          thumbnail: typeof thumbnail === "string" ? thumbnail : undefined,
          publishedAt:
            typeof published === "string"
              ? published
              : new Date().toISOString(),
        },
      ];
    });
    return sortByRecent(posts).slice(0, POSTS_PER_PLATFORM);
  } catch {
    return [];
  }
}

interface InstagramMediaItem {
  id: string;
  caption?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
}

async function fetchInstagramPosts(): Promise<SocialPost[]> {
  if (!env.instagramAccessToken || !env.instagramBusinessAccountId) return [];

  try {
    const url = new URL(
      `https://graph.facebook.com/v21.0/${env.instagramBusinessAccountId}/media`
    );
    url.searchParams.set(
      "fields",
      "id,caption,media_url,thumbnail_url,permalink,timestamp"
    );
    url.searchParams.set("limit", String(POSTS_PER_PLATFORM));
    url.searchParams.set("access_token", env.instagramAccessToken);

    const res = await fetch(url);
    if (!res.ok) return [];

    const data = (await res.json()) as { data?: InstagramMediaItem[] };
    const posts = (data.data ?? []).map((item) => ({
      id: `instagram-${item.id}`,
      platform: "instagram" as const,
      url: item.permalink,
      title: item.caption ?? "",
      thumbnail: item.thumbnail_url ?? item.media_url,
      publishedAt: item.timestamp,
    }));
    return sortByRecent(posts).slice(0, POSTS_PER_PLATFORM);
  } catch {
    return [];
  }
}

interface FacebookPostItem {
  id: string;
  message?: string;
  full_picture?: string;
  permalink_url: string;
  created_time: string;
}

async function fetchFacebookPosts(): Promise<SocialPost[]> {
  if (!env.facebookPageId || !env.facebookPageAccessToken) return [];

  try {
    const url = new URL(
      `https://graph.facebook.com/v21.0/${env.facebookPageId}/posts`
    );
    url.searchParams.set(
      "fields",
      "id,message,full_picture,permalink_url,created_time"
    );
    url.searchParams.set("limit", String(POSTS_PER_PLATFORM));
    url.searchParams.set("access_token", env.facebookPageAccessToken);

    const res = await fetch(url);
    if (!res.ok) return [];

    const data = (await res.json()) as { data?: FacebookPostItem[] };
    const posts = (data.data ?? []).map((item) => ({
      id: `facebook-${item.id}`,
      platform: "facebook" as const,
      url: item.permalink_url,
      title: item.message ?? "",
      thumbnail: item.full_picture,
      publishedAt: item.created_time,
    }));
    return sortByRecent(posts).slice(0, POSTS_PER_PLATFORM);
  } catch {
    return [];
  }
}

export async function getSocialFeed(
  youtubeChannelId: string
): Promise<SocialPost[]> {
  const cacheKey = youtubeChannelId;
  if (cache && cache.key === cacheKey && cache.expiresAt > Date.now()) {
    return cache.posts;
  }

  const [youtube, instagram, facebook] = await Promise.all([
    fetchYoutubePosts(youtubeChannelId),
    fetchInstagramPosts(),
    fetchFacebookPosts(),
  ]);

  // Each platform already contributes at most POSTS_PER_PLATFORM; this just
  // merges them into one recency-sorted list for callers that want "latest
  // overall" — MAX_POSTS is a defensive cap, not the real limit.
  const posts = sortByRecent([...youtube, ...instagram, ...facebook]).slice(
    0,
    MAX_POSTS
  );

  cache = { key: cacheKey, expiresAt: Date.now() + CACHE_TTL_MS, posts };
  return posts;
}
