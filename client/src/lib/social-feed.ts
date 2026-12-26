import { API_URL } from "./api";

export type SocialPlatform = "youtube" | "instagram" | "facebook";

export interface SocialPost {
  id: string;
  platform: SocialPlatform;
  url: string;
  title: string;
  thumbnail?: string;
  publishedAt: string;
}

// The feed is "automatic" rather than real-time: 10 minutes of staleness is
// an acceptable trade for not re-fetching three external APIs on every
// page view. No fallback data here (unlike site-settings) — an empty feed
// before any platform is configured is a legitimate, expected state.
export async function getSocialFeed(): Promise<SocialPost[]> {
  try {
    const res = await fetch(`${API_URL}/social-feed`, {
      next: { revalidate: 600, tags: ["social-feed"] },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { posts: SocialPost[] };
    return data.posts;
  } catch {
    return [];
  }
}
