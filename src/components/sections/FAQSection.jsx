"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function FAQSection() {
  const t = useTranslations("FAQ");
  const faqs = t.raw("items");
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      className="w-full bg-white px-[1vw] pb-5 pt-3 sm:pb-[8vh] sm:pt-[6vh]"
    >
      <div className="mx-auto w-full" style={{ maxWidth: "min(92vw, 1200px)" }}>
        <h2
          className="mb-6 text-center font-normal text-black sm:mb-[4vh]"
          style={{ fontSize: "clamp(22px, 2.4vw, 32px)" }}
        >
          <span
            className="font-serif font-bold text-[#dc1739]"
            style={{ fontSize: "clamp(32px, 3.8vw, 56px)" }}
          >
            {t("titleBold")}
          </span>{" "}
          {/* A non-breaking space keeps the "!" attached to the word before
              it, so it can never wrap onto a line of its own. */}
          {t("titleNormal").replace(/\s+!/, " !")}
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5vh" }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={`${faq.question}-${index}`}
                className="overflow-hidden rounded-md border border-[#e5e5e5] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between text-left font-normal text-gray-800"
                  style={{
                    paddingTop: "2vh",
                    paddingBottom: "2vh",
                    paddingLeft: "3vw",
                    paddingRight: "3vw",
                    gap: "2vw",
                    fontSize: "clamp(14px, 1.3vw, 20px)",
                  }}
                >
                  <span>
                    {index + 1}. {faq.question}
                  </span>

                  <span
                    className="shrink-0 flex items-center justify-center rounded-full bg-[#dc1739] font-bold text-white"
                    style={{
                      width: "clamp(28px, 2.2vw, 36px)",
                      height: "clamp(28px, 2.2vw, 36px)",
                      fontSize: "clamp(14px, 1.2vw, 18px)",
                    }}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="leading-7 text-[#444]"
                    style={{
                      paddingLeft: "3vw",
                      paddingRight: "3vw",
                      paddingBottom: "2.5vh",
                      fontSize: "clamp(13px, 1.1vw, 17px)",
                    }}
                  >
                    {faq.answer ? <p>{faq.answer}</p> : null}

                    {Array.isArray(faq.sections)
                      ? faq.sections.map((section, sectionIndex) => (
                          <div
                            key={`${section.heading}-${sectionIndex}`}
                            className={sectionIndex > 0 ? "mt-3" : undefined}
                          >
                            {section.heading ? (
                              <p className="font-semibold text-gray-800">
                                {section.heading}
                              </p>
                            ) : null}

                            <ul className="mt-1 list-disc space-y-1 pl-5">
                              {(section.points || []).map((point, pointIndex) => (
                                <li key={pointIndex}>{point}</li>
                              ))}
                            </ul>
                          </div>
                        ))
                      : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
