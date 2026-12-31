"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import QRCode from "qrcode";

import appMockup from "@/assets/images/app-mockup.webp";
import bgRangoli from "@/assets/images/bg2.webp";

// =====================================================
// APP STORE AND GOOGLE PLAY URLS
// =====================================================

// iOS app is not on the App Store yet: the App Store button and QR show
// "Coming soon" with no link until it is published.

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.shubhakalyana.matrimony";

// =====================================================
// APPLE LOGO
// =====================================================

function AppleLogo(props) {
  return (
    <svg
      viewBox="0 0 384 512"
      className={props.className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

// =====================================================
// GOOGLE PLAY LOGO
// =====================================================

function GooglePlayLogo(props) {
  return (
    <svg
      viewBox="0 0 512 512"
      className={props.className}
      aria-hidden="true"
    >
      <path
        d="M99.6 8.6C93 12.1 88 18.1 85.4 25.7L272 212.3l58.2-58.2L108.5 4.9c-3-1.8-6.4-2.9-9.9-2.9-.4 0-.7 0-1 .1z"
        fill="#00d2ff"
      />

      <path
        d="M330.2 154.1L272 212.3 85.4 25.7C82.9 32.9 82 40.9 82 48v416c0 6.5.8 13.9 3 20.6L272 300.3l58.2-58.2 79.9-45.6-79.9-42.4z"
        fill="#00d2ff"
        opacity="0"
      />

      <path
        d="M18 22C10 28 4 39 4 55v402c0 16 6 27 14 33l236.4-236L18 22z"
        fill="#00d2ff"
      />

      <path
        d="M18 22l236.4 232L18 490c8 6 20 5.3 30.9-.9l260.9-149.6-77.6-77.9-214.2 214z"
        fill="#ea4335"
      />

      <path
        d="M330.2 154.1L48.9 5.1C38 -1.1 26 -.4 18 5.6l236.4 232.4 75.8-83.9z"
        fill="#fbbc04"
      />

      <path
        d="M254.4 237.6l77.6 77.9 128.6-73.7c10.9-6.3 17.4-15.6 17.4-25.7s-6.5-19.4-17.4-25.7L330.2 154.1l-75.8 83.5z"
        fill="#4285f4"
      />

      <path
        d="M48.9 508.9c10.9 6.2 22.9 6.9 30.9.9l260.9-149.6-77.6-77.9L48.9 508.9z"
        fill="#34a853"
      />
    </svg>
  );
}

// =====================================================
// DYNAMIC QR CODE COMPONENT
// =====================================================

function DownloadQRCode({ url, label, alt, comingSoon = false }) {
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    if (comingSoon || !url) return undefined;

    let isMounted = true;

    const generateQRCode = async () => {
      try {
        const generatedQRCode = await QRCode.toDataURL(url, {
          width: 300,
          margin: 1,
          errorCorrectionLevel: "H",
        });

        if (isMounted) {
          setQrDataUrl(generatedQRCode);
        }
      } catch (error) {
        console.error(`Failed to generate ${label} QR code:`, error);
      }
    };

    generateQRCode();

    return () => {
      isMounted = false;
    };
  }, [url, label, comingSoon]);

  return (
    <div className="flex min-w-0 flex-1 max-w-[120px] flex-col items-center sm:max-w-[135px] lg:max-w-[150px]">
      {/* QR BOX */}
      <div
        className="
          flex
          aspect-square
          w-full
          items-center
          justify-center
          rounded-xl
          bg-white
          p-2.5
          shadow-lg
        "
      >
        {comingSoon ? (
          <div
            role="img"
            aria-label={alt}
            className="flex h-full w-full items-center justify-center rounded border-2 border-dashed border-gray-300 text-center text-xs font-semibold text-gray-500"
          >
            Coming
            <br />
            soon
          </div>
        ) : qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt={alt}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="h-full w-full animate-pulse rounded bg-gray-100" />
        )}
      </div>

      {/* TEXT BELOW QR */}
      <p
        className="
          mt-2
          w-full
          text-center
          text-[10px]
          font-semibold
          leading-4
          text-white
          sm:text-[11px]
          lg:text-xs
        "
      >
        {label}
      </p>
    </div>
  );
}

// =====================================================
// MAIN APP DOWNLOAD SECTION
// =====================================================

export default function AppDownloadSection({ compactMobile = false }) {
  const t = useTranslations("AppDownload");

  const sectionPadding = compactMobile
    ? "pb-5 pt-10 sm:py-14"
    : "py-14";

  return (
    <section
      className={`bg-white px-4 ${sectionPadding} sm:px-8 lg:px-10`}
    >
      <div className="mx-auto max-w-[1100px]">
        <div
          className="
            relative
            mt-8
            flex
            items-center
            overflow-visible
            rounded-2xl
            bg-[#dc1739]
            px-5
            pt-10
            pb-10
            text-white
            shadow-[0_18px_45px_rgba(220,23,57,0.16)]
            sm:mt-10
            sm:px-8
            sm:pt-7
            sm:pb-5
            lg:mt-8
            lg:min-h-[220px]
            lg:px-10
            lg:pt-6
            lg:pb-3
          "
        >
          {/* ================================================= */}
          {/* RANGOLI BACKGROUND */}
          {/* ================================================= */}

          <div
            className="
              pointer-events-none
              absolute
              inset-y-0
              left-1/2
              flex
              -translate-x-1/2
              items-center
              opacity-60
            "
          >
            <Image
              src={bgRangoli}
              alt=""
              width={230}
              height={150}
              className="h-auto w-[210px] sm:w-[230px]"
            />
          </div>

          {/* ================================================= */}
          {/* MAIN CONTENT */}
          {/* ================================================= */}

          <div
            className="
              grid
              w-full
              items-center
              gap-4
              lg:grid-cols-[190px_minmax(0,1fr)_320px]
            "
          >
            {/* ================================================= */}
            {/* PHONE MOCKUP */}
            {/* ================================================= */}

            <div
              className="
                relative
                mx-auto
                -mt-20
                h-[300px]
                w-[145px]
                sm:h-[380px]
                sm:w-[180px]
                lg:-mb-14
                lg:-mt-24
              "
            >
              <Image
                src={appMockup}
                alt="Shubha Kalyana app preview"
                fill
                sizes="140px"
                className="object-contain drop-shadow-2xl"
              />
            </div>

            {/* ================================================= */}
            {/* TEXT CONTENT */}
            {/* ================================================= */}

            <div className="relative z-10 text-center lg:text-left">
              <h3 className="text-xl font-semibold leading-tight sm:text-2xl">
                {t("title")}
              </h3>

              <p className="mx-auto mt-2 max-w-[420px] text-[20px] font-normal leading-6 text-white/90 lg:mx-0">
                {t("subtitle")}
              </p>

              <p className="mt-4 text-[18px] font-semibold">
                {t("downloadNow")}
              </p>

              {/* ================================================= */}
              {/* DOWNLOAD BUTTONS */}
              {/* ================================================= */}

              <div
                className="
                  mt-2
                  flex
                  flex-col
                  items-center
                  gap-2.5
                  sm:flex-row
                  sm:flex-wrap
                  sm:justify-center
                  lg:justify-start
                "
              >
                {/* APP STORE BUTTON */}

                <div
                  aria-label="App Store, coming soon"
                  className="
                    flex
                    h-10
                    w-[180px]
                    cursor-default
                    items-center
                    justify-center
                    gap-2
                    rounded-lg
                    bg-black
                    px-3
                    text-white
                    sm:w-auto
                    sm:justify-start
                  "
                >
                  <AppleLogo className="h-5 w-5" />

                  <span className="leading-none">
                    <span className="block text-[8px] uppercase tracking-wide">
                      Coming soon on the
                    </span>

                    <span className="block text-[13px] font-semibold">
                      App Store
                    </span>
                  </span>
                </div>

                {/* GOOGLE PLAY BUTTON */}

                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get it on Google Play"
                  className="
                    flex
                    h-10
                    w-[180px]
                    items-center
                    justify-center
                    gap-2
                    rounded-lg
                    bg-black
                    px-3
                    text-white
                    transition
                    hover:scale-105
                    sm:w-auto
                    sm:justify-start
                  "
                >
                  <GooglePlayLogo className="h-5 w-5" />

                  <span className="leading-none">
                    <span className="block text-[8px] uppercase tracking-wide">
                      Get it on
                    </span>

                    <span className="block text-[13px] font-semibold">
                      Google Play
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* ================================================= */}
            {/* QR CODES */}
            {/* ================================================= */}

           <div
  className="
    flex
    w-full
    items-start
    justify-center
    gap-3
    sm:gap-4
    lg:w-auto
    lg:justify-self-end
    lg:-translate-x-5
  "
>
              {/* ================================================= */}
              {/* iOS QR */}
              {/* ================================================= */}

              <DownloadQRCode
                comingSoon
                label="iOS app coming soon"
                alt="iOS app coming soon"
              />

              {/* ================================================= */}
              {/* ANDROID QR */}
              {/* ================================================= */}

              <DownloadQRCode
                url={GOOGLE_PLAY_URL}
                label="Scan this to get Android app"
                alt="Scan this QR code to get the Android app"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}