import type { Metadata } from "next";
import { BannerForm } from "@/components/admin/banner-form";

export const metadata: Metadata = { title: "New banner" };

export default function NewBannerPage() {
  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        New banner
      </h1>
      <div className="mt-6">
        <BannerForm />
      </div>
    </div>
  );
}
