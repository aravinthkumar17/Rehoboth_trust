import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryForm } from "@/components/admin/story-form";
import { ApiUnavailableNotice } from "@/components/admin/api-unavailable-notice";
import { adminJsonSafe } from "@/lib/admin-session";
import type { AdminStory } from "@/lib/admin-types";

export const metadata: Metadata = { title: "Edit story" };

export default async function EditStoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await adminJsonSafe<{ stories: AdminStory[] }>(
    "/stories/admin/all"
  );

  if (!result) {
    return (
      <div>
        <h1 className="font-heading text-navy-900 text-2xl font-semibold">
          Edit story
        </h1>
        <div className="mt-6">
          <ApiUnavailableNotice label="this story" />
        </div>
      </div>
    );
  }

  const story = result.stories.find((s) => s._id === id);
  if (!story) notFound();

  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        Edit story
      </h1>
      <div className="mt-6">
        <StoryForm story={story} />
      </div>
    </div>
  );
}
