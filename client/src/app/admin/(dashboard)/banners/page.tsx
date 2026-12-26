import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
import type { AdminBanner } from "@/lib/admin-types";

export const metadata: Metadata = { title: "Home Banners" };

export default async function AdminBannersPage() {
  const result = await adminJsonSafe<{ banners: AdminBanner[] }>(
    "/banners/admin/all"
  );

  const header = (
    <div className="flex items-center justify-between gap-4">
      <div>
        <h1 className="font-heading text-navy-900 text-2xl font-semibold">
          Home Banners
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          The slider shown at the top of the home page.
        </p>
      </div>
      <Button asChild size="sm">
        <Link href="/admin/banners/new">
          <Plus data-icon="inline-start" />
          New banner
        </Link>
      </Button>
    </div>
  );

  if (!result) {
    return (
      <div>
        {header}
        <div className="mt-6">
          <ApiUnavailableNotice label="home banners" />
        </div>
      </div>
    );
  }

  const { banners } = result;

  return (
    <div>
      {header}

      <div className="border-navy-900/10 bg-card mt-6 rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-0">Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Order</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-0" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {banners.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-muted-foreground py-8 text-center"
                >
                  No banners yet.
                </TableCell>
              </TableRow>
            )}
            {banners.map((banner) => (
              <TableRow key={banner._id}>
                <TableCell>
                  <div className="relative h-12 w-20 overflow-hidden rounded-md">
                    <Image
                      src={banner.image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-navy-900 font-medium">{banner.title}</p>
                  {banner.eyebrow && (
                    <p className="text-muted-foreground text-xs">
                      {banner.eyebrow}
                    </p>
                  )}
                </TableCell>
                <TableCell>{banner.order}</TableCell>
                <TableCell>
                  <Badge variant={banner.active ? "default" : "secondary"}>
                    {banner.active ? "Active" : "Hidden"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon-sm" asChild>
                      <Link
                        href={`/admin/banners/${banner._id}`}
                        aria-label={`Edit ${banner.title}`}
                      >
                        <Pencil />
                      </Link>
                    </Button>
                    <DeleteButton
                      resource="banners"
                      id={banner._id}
                      label={banner.title}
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
