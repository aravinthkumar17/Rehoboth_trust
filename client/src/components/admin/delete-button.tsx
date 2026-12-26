"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

export function DeleteButton({
  resource,
  id,
  label,
}: {
  resource: "stories" | "news" | "inquiries" | "banners";
  id: string;
  label: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onDelete() {
    if (!window.confirm(`Delete "${label}"? This cannot be undone.`)) return;

    setLoading(true);
    const res = await apiFetch(`/${resource}/admin/${id}`, {
      method: "DELETE",
    });
    setLoading(false);

    if (res.ok) {
      if (resource === "stories") {
        await fetch("/api/revalidate-stories", { method: "POST" }).catch(
          () => {}
        );
      }
      if (resource === "banners") {
        await fetch("/api/revalidate-banners", { method: "POST" }).catch(
          () => {}
        );
      }
      router.refresh();
    } else {
      window.alert("Could not delete. Please try again.");
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={`Delete ${label}`}
      disabled={loading}
      onClick={onDelete}
    >
      <Trash2 className="text-destructive" />
    </Button>
  );
}
