import type { ReactNode } from "react";
import { Logo } from "@/components/common/logo";
import { AdminNav } from "@/components/admin/admin-nav";
import { LogoutButton } from "@/components/admin/logout-button";
import type { AdminSession } from "@/lib/admin-session";

export function AdminShell({
  admin,
  children,
}: {
  admin: AdminSession;
  children: ReactNode;
}) {
  return (
    <div className="bg-muted/30 flex min-h-dvh flex-col sm:flex-row">
      <aside className="border-navy-900/10 bg-card flex shrink-0 flex-col border-b sm:w-56 sm:border-r sm:border-b-0">
        <div className="border-navy-900/10 border-b px-4 py-4 sm:py-5">
          <Logo href="/admin" />
        </div>
        <AdminNav />
        <div className="border-navy-900/10 mt-auto border-t p-3 text-sm">
          <p className="text-navy-900 truncate font-medium">{admin.name}</p>
          <p className="text-muted-foreground truncate text-xs">
            {admin.email}
          </p>
          <div className="mt-2">
            <LogoutButton />
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
    </div>
  );
}
