import type { Metadata } from "next";
import { SiteSettingsForm } from "@/components/admin/site-settings-form";
import { ApiUnavailableNotice } from "@/components/admin/api-unavailable-notice";
import { adminJsonSafe } from "@/lib/admin-session";
import type { AdminSiteSettings } from "@/lib/admin-types";

export const metadata: Metadata = { title: "Site Settings" };

export default async function AdminSiteSettingsPage() {
  const result = await adminJsonSafe<{ settings: AdminSiteSettings }>(
    "/settings"
  );

  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        Site Settings
      </h1>
      <p className="text-muted-foreground mt-1 text-sm">
        Edit the trust&apos;s name, founder bio, contact details and bank
        details shown across the public site, in English and Tamil.
      </p>

      <div className="mt-6">
        {result ? (
          <SiteSettingsForm settings={result.settings} />
        ) : (
          <ApiUnavailableNotice label="the site settings" />
        )}
      </div>
    </div>
  );
}
