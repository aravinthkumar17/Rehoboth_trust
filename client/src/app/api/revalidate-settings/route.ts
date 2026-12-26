import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-session";

// Lets the admin settings form clear the 60s ISR cache on save, so an edit
// is visible on the public site immediately instead of up to a minute
// later. Gated on the admin session cookie purely to stop this being
// spammed by anyone — revalidating isn't itself sensitive.
export async function POST() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  // updateTag isn't available here (Route Handlers, not Server Actions),
  // so force the equivalent immediate expiry instead of "max"'s
  // stale-while-revalidate behaviour.
  revalidateTag("site-settings", { expire: 0 });
  // Settings also covers the YouTube channel ID used by the social feed,
  // so a changed ID should take effect immediately too, not after 10 min.
  revalidateTag("social-feed", { expire: 0 });
  return NextResponse.json({ revalidated: true });
}
