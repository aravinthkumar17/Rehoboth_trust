"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, MailOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

export function InquiryReadToggle({ id, read }: { id: string; read: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    const res = await apiFetch(`/inquiries/admin/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ read: !read }),
    });
    setLoading(false);

    if (res.ok) {
      router.refresh();
    } else {
      window.alert("Could not update. Please try again.");
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={read ? "Mark as unread" : "Mark as read"}
      disabled={loading}
      onClick={toggle}
    >
      {read ? <MailOpen /> : <Mail className="text-gold-600" />}
    </Button>
  );
}
