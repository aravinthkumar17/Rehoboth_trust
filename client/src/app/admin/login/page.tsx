import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/common/logo";
import { getAdminSession } from "@/lib/admin-session";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const admin = await getAdminSession();
  if (admin) redirect("/admin");

  return (
    <div className="bg-navy-950 flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo variant="on-dark" />
        </div>
        <div className="border-cream/10 bg-card rounded-2xl border p-6 shadow-xl">
          <h1 className="font-heading text-navy-900 text-lg font-semibold">
            Admin sign in
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Manage stories and news for the Rehoboth Trust site.
          </p>
          <div className="mt-6">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
