import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { isLocale, LOCALE_COOKIE, localePath, negotiateLocale, stripLocale } from "@/i18n/config";

const PROTECTED = ["/dashboard", "/lab", "/vocabulary", "/profile"];
const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * 1. Every page lives under /en or /ar. A path without one is redirected to the visitor's
 *    language: the last one they used (cookie), else their browser's preference.
 * 2. An optimistic check on the session cookie only, to redirect signed-out visitors early.
 *    It cannot tell whether the cookie is still valid, so pages and Server Actions verify
 *    the session themselves (see src/lib/session.ts).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (!isLocale(first)) {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isLocale(saved) ? saved : negotiateLocale(request.headers.get("accept-language"));
    const url = request.nextUrl.clone();
    url.pathname = localePath(locale, pathname);
    return NextResponse.redirect(url);
  }

  const path = stripLocale(pathname);
  if (PROTECTED.some((p) => path === p || path.startsWith(`${p}/`)) && !getSessionCookie(request)) {
    const url = new URL(localePath(first, "/sign-in"), request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  const response = NextResponse.next();
  // Remember the language, so links without a locale (emails, bookmarks) open in it.
  if (request.cookies.get(LOCALE_COOKIE)?.value !== first) {
    response.cookies.set(LOCALE_COOKIE, first, { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
  }
  return response;
}

export const config = {
  // Everything except API routes, Next internals and files with an extension (icons, sw.js, manifest).
  matcher: ["/((?!api/|_next/|.*\\.[^/]+$).*)"],
};
