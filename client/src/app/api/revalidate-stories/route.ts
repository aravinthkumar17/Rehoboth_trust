import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-session";

// Lets the admin story form/delete action clear the 60s ISR cache on
// save, so a publish/edit/delete is visible on the public /stories pages
// immediately instead of up to a minute later. Same pattern as
// revalidate-settings.
export async function POST() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  revalidateTag("stories", { expire: 0 });
  return NextResponse.json({ revalidated: true });
}
