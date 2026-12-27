import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

const CANONICAL_HOST = "rehobothtrust.org.in";
const LOCALE_COOKIE = "NEXT_LOCALE";
const PUBLIC_FILE = /\.[^/]+$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (request.nextUrl.hostname === `www.${CANONICAL_HOST}`) {
    const url = request.nextUrl.clone();
    url.hostname = CANONICAL_HOST;
    return NextResponse.redirect(url, 308);
  }

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const firstSegment = pathname.split("/")[1] ?? "";
  const rest = pathname.slice(firstSegment.length + 1) || "";

  if (firstSegment === defaultLocale || (firstSegment.length === 2 && !isLocale(firstSegment))) {
    const url = request.nextUrl.clone();
    url.pathname = rest || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.rewrite(url);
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
