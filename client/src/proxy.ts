import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

const LOCALE_COOKIE = "NEXT_LOCALE";
const PUBLIC_FILE = /\.[^/]+$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const firstSegment = pathname.split("/")[1] ?? "";

  // English is the only public locale. Redirect unsupported locale paths,
  // including /ta, to the equivalent English page.
  if (firstSegment && firstSegment !== defaultLocale && firstSegment.length === 2) {
    const rest = pathname.slice(firstSegment.length + 1) || "";
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${rest}`;
    return NextResponse.redirect(url);
  }

  if (isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  response.cookies.set(LOCALE_COOKIE, defaultLocale, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  matcher: [
    "/((?!_next|api|admin|favicon.ico|apple-icon.png|robots.txt|sitemap.xml).*)",
  ],
};
