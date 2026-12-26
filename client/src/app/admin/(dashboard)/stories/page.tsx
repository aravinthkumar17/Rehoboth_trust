import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DeleteButton } from "@/components/admin/delete-button";
import { ApiUnavailableNotice } from "@/components/admin/api-unavailable-notice";
import { adminJsonSafe } from "@/lib/admin-session";
import type { AdminStory } from "@/lib/admin-types";

export const metadata: Metadata = { title: "Stories" };

export default async function AdminStoriesPage() {
  const result = await adminJsonSafe<{ stories: AdminStory[] }>(
    "/stories/admin/all"
  );

  const storiesHeader = (
    <div className="flex items-center justify-between gap-4">
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        Stories
      </h1>
      <Button asChild size="sm">
        <Link href="/admin/stories/new">
          <Plus data-icon="inline-start" />
          New story
        </Link>
      </Button>
    </div>
  );

  if (!result) {
    return (
      <div>
        {storiesHeader}
        <div className="mt-6">
          <ApiUnavailableNotice label="stories" />
        </div>
      </div>
    );
  }

  const { stories } = result;

  return (
    <div>
      {storiesHeader}

      <div className="border-navy-900/10 bg-card mt-6 rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead className="w-0" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {stories.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-muted-foreground py-8 text-center"
                >
                  No stories yet.
                </TableCell>
              </TableRow>
            )}
            {stories.map((story) => (
              <TableRow key={story._id}>
                <TableCell>
                  <p className="text-navy-900 font-medium">{story.title}</p>
                  <p className="text-muted-foreground text-xs">/{story.slug}</p>
                </TableCell>
                <TableCell>
                  <Badge variant={story.published ? "default" : "secondary"}>
                    {story.published ? "Published" : "Draft"}
                  </Badge>
                </TableCell>
                <TableCell>{story.featured ? "Yes" : "—"}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon-sm" asChild>
                      <Link
                        href={`/admin/stories/${story._id}`}
                        aria-label={`Edit ${story.title}`}
                      >
                        <Pencil />
                      </Link>
                    </Button>
                    <DeleteButton
                      resource="stories"
                      id={story._id}
                      label={story.title}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
