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
import type { AdminNewsItem } from "@/lib/admin-types";

export const metadata: Metadata = { title: "News" };

export default async function AdminNewsPage() {
  const result = await adminJsonSafe<{ news: AdminNewsItem[] }>(
    "/news/admin/all"
  );

  const newsHeader = (
    <div className="flex items-center justify-between gap-4">
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        News
      </h1>
      <Button asChild size="sm">
        <Link href="/admin/news/new">
          <Plus data-icon="inline-start" />
          New news item
        </Link>
      </Button>
    </div>
  );

  if (!result) {
    return (
      <div>
        {newsHeader}
        <div className="mt-6">
          <ApiUnavailableNotice label="news items" />
        </div>
      </div>
    );
  }

  const { news } = result;

  return (
    <div>
      {newsHeader}

      <div className="border-navy-900/10 bg-card mt-6 rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-0" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {news.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-muted-foreground py-8 text-center"
                >
                  No news items yet.
                </TableCell>
              </TableRow>
            )}
            {news.map((item) => (
              <TableRow key={item._id}>
                <TableCell>
                  <p className="text-navy-900 font-medium">{item.title}</p>
                  <p className="text-muted-foreground text-xs">/{item.slug}</p>
                </TableCell>
                <TableCell>
                  {new Date(item.date).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <Badge variant={item.published ? "default" : "secondary"}>
                    {item.published ? "Published" : "Draft"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon-sm" asChild>
                      <Link
                        href={`/admin/news/${item._id}`}
                        aria-label={`Edit ${item.title}`}
                      >
                        <Pencil />
                      </Link>
                    </Button>
                    <DeleteButton
                      resource="news"
                      id={item._id}
                      label={item.title}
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
