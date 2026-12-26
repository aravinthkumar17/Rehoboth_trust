import type { Metadata } from "next";
import { StoryForm } from "@/components/admin/story-form";

export const metadata: Metadata = { title: "New story" };

export default function NewStoryPage() {
  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        New story
      </h1>
      <div className="mt-6">
        <StoryForm />
      </div>
    </div>
  );
}
