// /sitemap.xml -- the list of public pages we want Google to index, with the
// English / Kannada / Hindi versions of each page linked to each other
// (hreflang), so Google shows people the page in their language.
import { SITE_URL, SEO_LOCALES, DEFAULT_SEO_LOCALE, PUBLIC_PAGES, localizedPath } from "@/lib/seo";
import en from "@/messages/en.json";
import kn from "@/messages/kn.json";
import hi from "@/messages/hi.json";

const MESSAGES = { en, kn, hi };

// English (the default) has no /en in the address; other languages keep theirs.
const url = (locale, path) => `${SITE_URL}${localizedPath(locale, path)}`;

// Community pages (/lingayat, /vokkaliga, ...): only the ones that really
// exist in a language -- any other slug just shows the default community.
const communitySlugs = (locale) =>
  (MESSAGES[locale]?.CasteBrowse?.castes || []).map((caste) => caste.slug).filter(Boolean);

const entriesFor = (path, locales, priority) => {
  const languages = Object.fromEntries(locales.map((locale) => [locale, url(locale, path)]));
  if (locales.includes(DEFAULT_SEO_LOCALE)) {
    languages["x-default"] = url(DEFAULT_SEO_LOCALE, path);
  }

  return locales.map((locale) => ({
    url: url(locale, path),
    lastModified: new Date(),
    changeFrequency: path === "" ? "daily" : "weekly",
    priority,
    alternates: { languages },
  }));
};

export default function sitemap() {
  const pages = PUBLIC_PAGES.flatMap((path) => entriesFor(path, SEO_LOCALES, path === "" ? 1 : 0.6));

  const allSlugs = [...new Set(SEO_LOCALES.flatMap(communitySlugs))];
  const communities = allSlugs.flatMap((slug) =>
    entriesFor(
      `/${slug}`,
      SEO_LOCALES.filter((locale) => communitySlugs(locale).includes(slug)),
      0.8
    )
  );

  return [...pages, ...communities];
}
