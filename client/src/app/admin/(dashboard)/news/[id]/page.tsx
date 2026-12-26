import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsForm } from "@/components/admin/news-form";
import { ApiUnavailableNotice } from "@/components/admin/api-unavailable-notice";
import { adminJsonSafe } from "@/lib/admin-session";
import type { AdminNewsItem } from "@/lib/admin-types";

export const metadata: Metadata = { title: "Edit news item" };

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await adminJsonSafe<{ news: AdminNewsItem[] }>(
    "/news/admin/all"
  );

  if (!result) {
    return (
      <div>
        <h1 className="font-heading text-navy-900 text-2xl font-semibold">
          Edit news item
        </h1>
        <div className="mt-6">
          <ApiUnavailableNotice label="this news item" />
        </div>
      </div>
    );
  }

  const item = result.news.find((n) => n._id === id);
  if (!item) notFound();

  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        Edit news item
      </h1>
      <div className="mt-6">
        <NewsForm news={item} />
      </div>
    </div>
  );
}
