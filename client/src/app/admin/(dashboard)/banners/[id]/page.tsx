import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BannerForm } from "@/components/admin/banner-form";
import { ApiUnavailableNotice } from "@/components/admin/api-unavailable-notice";
import { adminJsonSafe } from "@/lib/admin-session";
import type { AdminBanner } from "@/lib/admin-types";

export const metadata: Metadata = { title: "Edit banner" };

export default async function EditBannerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await adminJsonSafe<{ banners: AdminBanner[] }>(
    "/banners/admin/all"
  );

  if (!result) {
    return (
      <div>
        <h1 className="font-heading text-navy-900 text-2xl font-semibold">
          Edit banner
        </h1>
        <div className="mt-6">
          <ApiUnavailableNotice label="this banner" />
        </div>
      </div>
    );
  }

  const banner = result.banners.find((b) => b._id === id);
  if (!banner) notFound();

  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        Edit banner
      </h1>
      <div className="mt-6">
        <BannerForm banner={banner} />
      </div>
    </div>
  );
}
