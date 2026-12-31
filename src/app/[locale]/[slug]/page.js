"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  BadgeCheck,
  Heart,
  CheckCircle,
  Users,
} from "lucide-react";

import { Link, useRouter } from "@/i18n/navigation";
import AppDownloadSection from "@/components/sections/AppDownloadSection";
import ContactSection from "@/components/sections/ContactSection";
import FeatureSection from "@/components/sections/FeatureSection";
import OnboardingModal from "@/components/onboarding/OnboardingModal";
import { blockBeforeLaunch, guardLaunchLink } from "@/components/launch/launchLock";

import bgImage from "@/assets/images/bg.png";
import bg2Image from "@/assets/images/bg2.webp";
import weddingImage from "@/assets/images/wed.webp";

export default function CastePage() {
  const { slug } = useParams();
  const router = useRouter();

  const [openIndex, setOpenIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const t = useTranslations("CastePage");
  const tFAQ = useTranslations("FAQ");
  const tCasteBrowse = useTranslations("CasteBrowse");

  const castesList = tCasteBrowse.raw("castes");
  const faqs = tFAQ.raw("items").slice(0, 4);

  const activeCaste =
    castesList.find((caste) => caste.slug === slug) || castesList[0];

  // The Explore section's white strip shows the first 6 communities, same
  // as the home page strip (client decision; 6 so the 2-per-row phone
  // layout has no empty slot) -- the full
  // list (including this page's own caste, even if it's beyond the first 5)
  // stays reachable via the footer's Caste Links.
  const exploreStripCastes = castesList.slice(0, 6);

  // Keeps this page's heading/copy reading "Lingayatha" in every locale,
  // matching the real caste name.
  const CASTE_DISPLAY_NAME_OVERRIDES = { lingayat: "Lingayatha" };
  const casteName =
    CASTE_DISPLAY_NAME_OVERRIDES[activeCaste?.slug] || activeCaste?.label || "Lingayatha";

  const casteDescription = t("descriptionTemplate", {
    caste: casteName,
  });

  // Client asked to hide the community stats band for now -- the data and
  // markup stay in place so it can be switched back on later.
  const SHOW_COMMUNITY_STATS = false;

  const stats = [
    {
      icon: Users,
      value: "12,500+",
      label: t("statActiveProfiles", { caste: casteName }),
    },
    {
      icon: BadgeCheck,
      value: "9,800+",
      label: t("statVerifiedMembers"),
    },
    {
      icon: Heart,
      value: "45,000+",
      label: t("statInterestsSent"),
    },
    {
      icon: CheckCircle,
      value: "2,300+",
      label: t("statSuccessfulConnections"),
    },
  ];

  return (
    <main className="w-full overflow-x-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-4 py-10 sm:px-6 md:flex-row md:justify-between lg:px-8 lg:py-16">
        <div className="pointer-events-none absolute -left-24 top-2/3 hidden h-[210px] w-[180px] -translate-y-1/2 opacity-40 grayscale lg:block">
          <Image src={bgImage} alt="" fill className="object-contain" />
        </div>

        <div className="relative z-10 w-full max-w-[600px] text-center md:text-left">
          <p className="text-xl font-normal text-gray-800 sm:text-4xl">
            {t("findMeaningful")}
          </p>

          {/* Wraps (balanced) when the caste name is long -- e.g.
              "Vishwakarma Matches" is wider than a phone screen. */}
          <h1 className="mt-2 text-balance break-words font-serif text-3xl font-bold leading-tight text-[#dc1739] sm:text-5xl">
            {casteName} {t("matchesSuffix")}
          </h1>

          <p className="mt-5 text-xl font-normal leading-7 text-gray-700">
            {casteDescription}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center rounded-md bg-[#dc1739] px-6 text-sm  text-white transition hover:bg-[#bd1230]"
              onClick={() => {
                if (!blockBeforeLaunch("register")) setOpen(true);
              }}
            >
              {t("createProfile")}
            </button>

            <Link
              href="/login"
              onClick={guardLaunchLink("login")}
              className="inline-flex h-12 items-center justify-center rounded-md border border-gray-300 px-6 text-sm font-semibold text-gray-700 transition hover:border-[#dc1739] hover:text-[#dc1739]"
            >
              {t("browseMatches")}
            </Link>
          </div>
        </div>

        <div className="relative h-[300px] w-full max-w-[350px] overflow-hidden rounded-xl sm:h-[360px]">
          <Image
            src={weddingImage}
            alt={`${casteName} couple`}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 90vw, 350px"
          />
        </div>
      </section>

      {/* Feature Section */}
      <FeatureSection titlePrefix="Why" titleBrand="Families" titleSuffix="trust us?" />

      {/* Explore Section */}
      <section className="relative mt-9 overflow-hidden bg-[#dc1739] px-4 py-10 text-white sm:px-6 sm:py-14 lg:px-8">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-90">
          <Image
            src={bg2Image}
            alt=""
            width={230}
            height={160}
            className="h-auto w-[230px]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[900px]">
          <h2 className="mb-8 text-center text-xl font-normal sm:mb-[4vh] sm:text-[clamp(16px,2.4vw,28px)]">
            <span className="font-yeseva text-3xl font-normal sm:mr-3 sm:text-[clamp(22px,4vw,48px)]">
              {t("exploreBold")}
            </span>{" "}
            {t("exploreSubtitle")}
          </h2>

          <div className="mb-4 flex flex-col items-center sm:hidden">
            <span className="text-xl font-medium">
              {t("casteIndicatorLabel")}
            </span>
            <span className="mt-2 h-0.5 w-16 bg-white" />
          </div>

          <div className="mb-2 hidden gap-y-3 sm:grid sm:grid-cols-6">
            {exploreStripCastes.map((caste) => (
              <div
                key={caste.slug}
                className="flex min-h-18 flex-col items-center justify-end"
              >
                {activeCaste?.slug === caste.slug && (
                  <>
                    <span className="text-xl font-medium">
                      {t("casteIndicatorLabel")}
                    </span>
                    <span className="mt-2 h-0.5 w-28 bg-white" />
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:mx-auto sm:max-w-[900px] sm:grid-cols-6 sm:gap-0 sm:overflow-hidden sm:rounded-[1.5vh] sm:bg-white sm:shadow-sm">
            {exploreStripCastes.map((caste, index) => (
              <button
                key={caste.slug}
                type="button"
                onClick={() => router.push(`/${caste.slug}`)}
                className={`min-h-12 rounded-full bg-white px-3 text-sm font-normal shadow-sm transition-all duration-200 hover:bg-red-50 hover:text-[#dc1739] active:scale-95 sm:rounded-none sm:bg-transparent sm:px-[1.5vw] sm:py-[clamp(22px,2vh,28px)] sm:text-[clamp(14px,1.4vw,18px)] sm:font-medium sm:shadow-none ${
                  activeCaste?.slug === caste.slug
                    ? "text-[#dc1739] ring-2 ring-[#dc1739]/40 sm:ring-0"
                    : "text-gray-900 sm:text-black"
                } ${
                  index
                    ? "sm:border-l sm:border-black"
                    : ""
                }`}
              >
                {caste.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section -- hidden for now at the client's request.
          Flip SHOW_COMMUNITY_STATS back to true to restore it. */}
      {SHOW_COMMUNITY_STATS && (
        <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="flex min-h-[200px] flex-col items-center justify-center rounded-lg border border-[#e5e5e5] bg-white px-5 py-6 text-center shadow-sm"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#fce8eb]">
                    <Icon className="h-6 w-6 text-[#dc1739]" />
                  </div>

                  <p className="text-xl font-bold text-black">{stat.value}</p>

                  <p className="mt-2 text-sm font-normal leading-5 text-gray-500">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <AppDownloadSection />

      {/* FAQ Section */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="mb-8 text-center text-2xl font-normal text-gray-600 sm:text-3xl">
            <span className="font-serif text-4xl font-bold text-[#dc1739]">
              {tFAQ("titleBold")}
            </span>{" "}
            {tFAQ("titleNormal")}
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={`${faq.question}-${index}`}
                  className="overflow-hidden rounded-md border border-[#dedede] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-black"
                  >
                    <span>
                      {index + 1}. {faq.question}
                    </span>

                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#dc1739] text-sm font-bold text-white">
                      {isOpen ? "-" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-sm font-normal leading-7 text-gray-700 sm:text-base">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection />

      {open && <OnboardingModal open={open} onClose={() => setOpen(false)} />}
    </main>
  );
}
