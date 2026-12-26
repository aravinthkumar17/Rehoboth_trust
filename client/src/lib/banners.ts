import { API_URL } from "./api";

export interface PublicBanner {
  _id: string;
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  order: number;
}

// Same defensive pattern as stories.ts: no fallback data from here — the
// Hero component itself falls back to the static hero content when this
// returns an empty list, so the home page never renders a blank banner.
export async function getBanners(): Promise<PublicBanner[]> {
  try {
    const res = await fetch(`${API_URL}/banners`, {
      next: { revalidate: 60, tags: ["banners"] },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { banners: PublicBanner[] };
    return data.banners;
  } catch {
    return [];
  }
}
