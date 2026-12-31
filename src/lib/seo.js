// Search engine (Google Search Console / Bing Webmaster) settings, shared by
// app/sitemap.js, app/robots.js and the layout metadata.

// The live address. shubhakalyana.com redirects here, so this is the one
// Google should index.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.shubhakalyana.com").replace(/\/$/, "");

// Languages offered in the website's language switcher. Other locales exist
// in routing but aren't linked from the site, so they stay out of the sitemap.
export const SEO_LOCALES = ["en", "kn", "hi"];
export const DEFAULT_SEO_LOCALE = "en";

// Public pages worth finding on Google ("" is the home page).
export const PUBLIC_PAGES = ["", "/about", "/contact", "/help", "/privacy", "/terms", "/refund", "/report"];

// Never useful in search results, or private: kept out of crawling.
export const PRIVATE_PATHS = ["/login", "/membership", "/profiles"];

export const SITE_NAME = "Shubha Kalyana";
export const SITE_TITLE = "Shubha Kalyana – Verified Matrimony for Karnataka Families";
export const SITE_DESCRIPTION =
  "Find your life partner on Shubha Kalyana. Verified matrimony profiles with photo and Aadhaar verification, search by community, and the app in English, Kannada and Hindi.";
export const SITE_IMAGE = "/launch-card-logo.png";

const SUPPORT_EMAIL = "support@shubhakalyana.com";
const SUPPORT_PHONE = "+91-96866-83147";

// Address of a page in a language. English (the default) has no prefix:
// "/contact"; others do: "/kn/contact". "" is the home page.
export const localizedPath = (locale, path = "") =>
  locale === DEFAULT_SEO_LOCALE ? path || "/" : `/${locale}${path}`;

// Title, description and canonical / language links for one public page.
// Each page having its own title is what lets Google label the page
// properly in results (and in sitelinks under the main result).
export const pageMetadata = async (params, path, { title, description }) => {
  const { locale } = await params;
  const url = localizedPath(locale, path);
  const languages = Object.fromEntries(SEO_LOCALES.map((code) => [code, localizedPath(code, path)]));
  languages["x-default"] = localizedPath(DEFAULT_SEO_LOCALE, path);

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale,
      images: [{ url: SITE_IMAGE, alt: SITE_NAME }],
    },
  };
};

// Structured data for the home page: tells Google the site's name and the
// organisation behind it (name, logo, support contact).
export const siteStructuredData = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ["Shubhakalyana", "Shubhakalyana.com"],
      url: `${SITE_URL}/`,
      inLanguage: ["en", "kn", "hi"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "Shubha Kalyana Matrimony Services Private Limited",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${SITE_IMAGE}`,
      email: SUPPORT_EMAIL,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: SUPPORT_PHONE,
        email: SUPPORT_EMAIL,
        areaServed: "IN",
        availableLanguage: ["English", "Kannada", "Hindi"],
      },
    },
  ],
});
