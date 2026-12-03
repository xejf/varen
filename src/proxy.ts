import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["en", "ar"];

/**
 * Locale negotiation: any path without a locale prefix is redirected to the
 * visitor's saved language (cookie), else their browser language, else English.
 */
export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const first = pathname.split("/")[1];
  if (LOCALES.includes(first)) return NextResponse.next();

  const saved = req.cookies.get("NEXT_LOCALE")?.value;
  const accept = req.headers.get("accept-language") ?? "";
  const locale = saved && LOCALES.includes(saved) ? saved : /^ar\b|,\s*ar\b/i.test(accept) ? "ar" : "en";
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|icon|apple-icon|opengraph-image|sitemap.xml|robots.txt|favicon.ico|.*\\..*).*)"],
};
