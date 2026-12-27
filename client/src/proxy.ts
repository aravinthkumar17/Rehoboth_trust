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
  const rest = pathname.slice(firstSegment.length + 1) || "";

  // Keep the locale prefix out of the browser address bar.
  if (firstSegment === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = rest || "/";
    return NextResponse.redirect(url);
  }

  // Unsupported locale paths, including /ta, use the equivalent root path.
  if (firstSegment.length === 2 && !isLocale(firstSegment)) {
    const url = request.nextUrl.clone();
    url.pathname = rest || "/";
    return NextResponse.redirect(url);
  }

  // Render the existing English route internally while keeping the public URL
  // at the root domain without /en.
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
