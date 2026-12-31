import { NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const USER_APP_URL =
  process.env.NEXT_PUBLIC_ONBOARDING_APP_URL || "http://localhost:5173";
const AUTH_PATHS = ["/login"];

const getUserAppUrl = () => USER_APP_URL.replace(/\/$/, "");

// Strip the locale prefix (e.g. /kn/login -> /login) so AUTH_PATHS checks
// still work regardless of which language segment is in the URL.
function stripLocale(pathname) {
  const segments = pathname.split("/");
  if (routing.locales.includes(segments[1])) {
    return "/" + segments.slice(2).join("/");
  }
  return pathname;
}

export async function proxy(request) {
  const pathWithoutLocale = stripLocale(request.nextUrl.pathname) || "/";

  if (AUTH_PATHS.some((path) => pathWithoutLocale.startsWith(path))) {
    return intlMiddleware(request);
  }

  const accessToken = request.cookies.get("accessToken")?.value;

  if (!accessToken) {
    return intlMiddleware(request);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1200);

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/me`, {
      headers: {
        cookie: `accessToken=${accessToken}`,
      },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      return intlMiddleware(request);
    }

    const payload = await response.json().catch(() => null);

    if (payload?.success === false) {
      return intlMiddleware(request);
    }

    return NextResponse.redirect(getUserAppUrl());
  } catch {
    return intlMiddleware(request);
  } finally {
    clearTimeout(timeout);
  }
}

export const config = {
  matcher: [
    // robots.txt / sitemap.xml are for search engines: no language redirect.
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)",
  ],
};
