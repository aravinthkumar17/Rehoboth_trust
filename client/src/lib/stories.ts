import { API_URL } from "./api";

export interface PublicStory {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  images: string[];
  location?: string;
  featured: boolean;
  publishedAt?: string;
}

// Same defensive pattern as social-feed.ts: no fallback data (unlike
// site-settings), since an empty list before any story is published is a
// legitimate, expected state, not a failure to paper over.
export async function getStories(): Promise<PublicStory[]> {
  try {
    const res = await fetch(`${API_URL}/stories`, {
      next: { revalidate: 60, tags: ["stories"] },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { stories: PublicStory[] };
    return data.stories;
  } catch {
    return [];
  }
}

export async function getStoryBySlug(
  slug: string
): Promise<PublicStory | null> {
  try {
    const res = await fetch(`${API_URL}/stories/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60, tags: ["stories"] },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { story: PublicStory };
    return data.story;
  } catch {
    return null;
  }
}
