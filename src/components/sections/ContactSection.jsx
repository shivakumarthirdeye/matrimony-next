"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import contactCouple from "@/assets/images/contact-couple.webp";
import ContactForm from "./ContactForm";

export default function ContactSection({
  compactMobile = false,
  tightMobileTop = false,
}) {
  const t = useTranslations("Contact");
  const sectionPadding = tightMobileTop
    ? "pb-8 pt-3 sm:py-8"
    : compactMobile
      ? "py-8 sm:py-8"
      : "py-8";
  const headingMargin = compactMobile ? "mb-6 sm:mb-8" : "mb-8";

  return (
    <section className={`bg-white px-4 ${sectionPadding} sm:px-6 lg:px-8`}>
      <h2 className={`${headingMargin} text-center text-3xl font-normal leading-tight text-gray-600 sm:text-4xl`}>
        <span className="font-serif font-semibold text-[#dc1739]">{t("titleBold")}</span>{" "}
        {t("titleNormal")}
      </h2>

      <div className="mx-auto flex w-full max-w-[1200px] flex-col overflow-hidden rounded-2xl border border-[#dddddd] bg-white shadow-sm md:flex-row md:items-stretch">
        <div className="relative min-h-[220px] w-full md:min-h-[340px] md:w-[45%]">
          <Image
            src={contactCouple}
            alt="Wedding couple"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 440px"
          />
        </div>

        <div className="flex flex-1 flex-col bg-white p-5 sm:p-6 lg:p-7">
          <ContactForm t={t} />
        </div>
      </div>
    </section>
  );
}
