import type { Metadata } from "next";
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
import { InquiryReadToggle } from "@/components/admin/inquiry-read-toggle";
import { ApiUnavailableNotice } from "@/components/admin/api-unavailable-notice";
import { adminJsonSafe } from "@/lib/admin-session";
import type { AdminInquiry } from "@/lib/admin-types";

export const metadata: Metadata = { title: "Inquiries" };

const TYPE_LABELS: Record<AdminInquiry["type"], string> = {
  contact: "Contact",
  volunteer: "Volunteer",
  partner: "Partner / CSR",
  sponsor: "Sponsor",
};

export default async function AdminInquiriesPage() {
  const result = await adminJsonSafe<{ inquiries: AdminInquiry[] }>(
    "/inquiries/admin/all"
  );

  if (!result) {
    return (
      <div>
        <h1 className="font-heading text-navy-900 text-2xl font-semibold">
          Inquiries
        </h1>
        <div className="mt-6">
          <ApiUnavailableNotice label="inquiries" />
        </div>
      </div>
    );
  }

  const { inquiries } = result;

  return (
    <div>
      <h1 className="font-heading text-navy-900 text-2xl font-semibold">
        Inquiries
      </h1>

      <div className="border-navy-900/10 bg-card mt-6 rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-0" />
              <TableHead>From</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Received</TableHead>
              <TableHead className="w-0" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-muted-foreground py-8 text-center"
                >
                  No inquiries yet.
                </TableCell>
              </TableRow>
            )}
            {inquiries.map((inquiry) => (
              <TableRow
                key={inquiry._id}
                className={inquiry.read ? "" : "bg-gold-500/5"}
              >
                <TableCell>
                  <InquiryReadToggle id={inquiry._id} read={inquiry.read} />
                </TableCell>
                <TableCell>
                  <p className="text-navy-900 font-medium">{inquiry.name}</p>
                  <a
                    href={`mailto:${inquiry.email}`}
                    className="text-muted-foreground text-xs hover:underline"
                  >
                    {inquiry.email}
                  </a>
                  {inquiry.phone && (
                    <p className="text-muted-foreground text-xs">
                      {inquiry.phone}
                    </p>
                  )}
                  {inquiry.organization && (
                    <p className="text-muted-foreground text-xs">
                      {inquiry.organization}
                    </p>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{TYPE_LABELS[inquiry.type]}</Badge>
                </TableCell>
                <TableCell className="max-w-xs">
                  <p className="text-muted-foreground line-clamp-3 text-sm">
                    {inquiry.message}
                  </p>
                </TableCell>
                <TableCell>
                  {new Date(inquiry.createdAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <DeleteButton
                    resource="inquiries"
                    id={inquiry._id}
                    label={inquiry.name}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
