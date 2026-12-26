import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-session";

// Lets the admin banner form/delete action clear the 60s ISR cache on
// save, so a slider change is visible on the home page immediately
// instead of up to a minute later. Same pattern as revalidate-stories.
export async function POST() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  revalidateTag("banners", { expire: 0 });
  return NextResponse.json({ revalidated: true });
}
