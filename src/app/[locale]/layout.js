import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { Yeseva_One, Outfit } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import FooterSection from "@/components/sections/FooterSection";
import LaunchLockDialog from "@/components/launch/LaunchLockDialog";
import UserSessionRedirect from "@/components/auth/UserSessionRedirect";
import { routing } from "@/i18n/routing";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/seo";
import "./globals.css";

// Default title / description for Google and link previews. Pages with
// their own metadata (e.g. About) still use theirs.
export async function generateMetadata({ params }) {
  const { locale } = await params;
  // Optional: Search Console "HTML tag" verification. Set the code Google
  // gives in Vercel as GOOGLE_SITE_VERIFICATION (not needed for DNS).
  const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

  return {
    metadataBase: new URL(SITE_URL),
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      url: locale === routing.defaultLocale ? "/" : `/${locale}`,
      locale,
      images: [{ url: "/launch-card-logo.png", alt: SITE_NAME }],
    },
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  };
}

const yesevaOne = Yeseva_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yeseva",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${yesevaOne.variable} ${outfit.variable}`}>
      <body className="m-0 w-full max-w-[100vw] overflow-x-hidden">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <UserSessionRedirect />
          <Navbar />
          <main className="w-full max-w-[100vw] overflow-x-hidden">
            {children}
          </main>
          <FooterSection />
          {/* "Opens at launch" popup for Login / Register during the countdown */}
          <LaunchLockDialog />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}