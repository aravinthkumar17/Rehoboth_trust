import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ApiUnavailableNotice } from "@/components/admin/api-unavailable-notice";
import { adminJsonSafe } from "@/lib/admin-session";
import type { AdminStory, AdminNewsItem, AdminBanner } from "@/lib/admin-types";

export const metadata: Metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  const [stories, news, banners] = await Promise.all([
    adminJsonSafe<{ stories: AdminStory[] }>("/stories/admin/all"),
    adminJsonSafe<{ news: AdminNewsItem[] }>("/news/admin/all"),
    adminJsonSafe<{ banners: AdminBanner[] }>("/banners/admin/all"),
  ]);

  const publishedStories =
    stories?.stories.filter((s) => s.published).length ?? 0;
  const publishedNews = news?.news.filter((n) => n.published).length ?? 0;
  const activeBanners = banners?.banners.filter((b) => b.active).length ?? 0;

  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        Dashboard
      </h1>
      <p className="text-muted-foreground mt-1 text-sm">
        A quick overview of the site&apos;s banners, stories and news.
      </p>

      {(!stories || !news || !banners) && (
        <div className="mt-6">
          <ApiUnavailableNotice label="the dashboard" />
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link href="/admin/banners">
          <Card className="hover:ring-navy-900/20 transition-shadow">
            <CardHeader>
              <CardTitle>Home Banners</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-navy-900 text-3xl font-semibold">
                {banners?.banners.length ?? "—"}
              </p>
              <p className="text-muted-foreground text-sm">
                {activeBanners} active
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/stories">
          <Card className="hover:ring-navy-900/20 transition-shadow">
            <CardHeader>
              <CardTitle>Stories</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-navy-900 text-3xl font-semibold">
                {stories?.stories.length ?? "—"}
              </p>
              <p className="text-muted-foreground text-sm">
                {publishedStories} published
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/news">
          <Card className="hover:ring-navy-900/20 transition-shadow">
            <CardHeader>
              <CardTitle>News</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-navy-900 text-3xl font-semibold">
                {news?.news.length ?? "—"}
              </p>
              <p className="text-muted-foreground text-sm">
                {publishedNews} published
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
