// /robots.txt -- tells search engines what they may crawl. Public pages are
// open; login, membership and member profile pages are kept out.
import { SITE_URL, PRIVATE_PATHS } from "@/lib/seo";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // English pages have no language prefix (/login), others do (/kn/login).
        disallow: ["/api/", ...PRIVATE_PATHS.flatMap((path) => [path, `/*${path}`])],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
