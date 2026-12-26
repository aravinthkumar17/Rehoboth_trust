import type { Metadata } from "next";
import { NewsForm } from "@/components/admin/news-form";

export const metadata: Metadata = { title: "New news item" };

export default function NewNewsPage() {
  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        New news item
      </h1>
      <div className="mt-6">
        <NewsForm />
      </div>
    </div>
  );
}
