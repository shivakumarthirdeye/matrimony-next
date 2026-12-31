"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import bgImage from "@/assets/images/bg2.webp";

export default function CasteBrowseSection() {
  const t = useTranslations("CasteBrowse");
  // The strip shows the first 6 communities (client decision; 6 so the
  // 2-per-row phone layout has no empty slot); the full list is still
  // browsable via the Community Links section in the footer.
  const castes = t.raw("castes").slice(0, 6);
  const router = useRouter();

  return (
    <section className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden bg-[#dc1739] px-4 pt-8 pb-16 sm:px-6 mt-8 sm:mt-12 lg:mt-16 sm:pt-12 sm:pb-24 lg:px-[4vw] lg:pt-[6vh] lg:pb-[10vh]">
      {/* Background Rangoli */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 opacity-70">
        <Image
          src={bgImage}
          alt="Rangoli Background"
          style={{
            width: "clamp(100px, 15vw, 300px)",
            height: "auto",
          }}
        />
      </div>

      {/* Content Wrapper */}
      <div
        className="relative z-10 mx-auto w-full"
        style={{ maxWidth: "92vw" }}
      >
        {/* Heading */}
        <h2 className="mb-6 text-center sm:mb-[4vh]">
          <span
            style={{
              fontFamily: "Yeseva One",
              fontSize: "clamp(22px, 4vw, 48px)",
              fontWeight: 400,
              marginRight: "12px",
              color: "#fff",
            }}
          >
            {t("titleBold")}
          </span>
          <span
            style={{
              fontSize: "clamp(16px, 2.4vw, 28px)",
              fontWeight: 400,
              color: "#fff",
            }}
          >
            {t("titleNormal")}
          </span>
        </h2>

        {/* Responsive Grid Card */}
        <div
          style={{
            width: "100%",
            maxWidth: "900px",
            margin: "0 auto",
            display: "grid",
            fill: "true",
            alignItems: "start",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            backgroundColor: "#fff",
            borderRadius: "1.5vh",
            overflow: "hidden",
          }}
        >
          {castes.map((caste, index) => (
            <button
              key={caste.slug}
              type="button"
              onClick={() => router.push(`/${caste.slug}`)}
              style={{
                padding: "clamp(22px, 2vh, 28px) 1.5vw",
                fontSize: "clamp(14px, 1.4vw, 18px)",
                fontWeight: 500,
                color: "#000",
                background: "white",
                border: "none",
                borderRight: index < castes.length - 1 ? "1px solid #000" : "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                textAlign: "center",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = "#ffe5e8";
                e.currentTarget.style.color = "#dc1739";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = "white";
                e.currentTarget.style.color = "#000";
              }}
            >
              {caste.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
