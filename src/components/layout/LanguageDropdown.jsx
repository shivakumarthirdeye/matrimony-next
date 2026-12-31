"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const languages = [
  { code: "kn", label: "Kannada" },
  { code: "hi", label: "Hindi" },
  { code: "en", label: "English" },
];

export default function LanguageDropdown() {
  const router = useRouter();
  const pathname = usePathname();
  const activeLocale = useLocale();
  const detailsRef = useRef(null);
  const activeLanguage = languages.find((lang) => lang.code === activeLocale)?.label || "Language";

  useEffect(() => {
    const close = () => detailsRef.current?.removeAttribute("open");

    const handlePointerDown = (event) => {
      if (!detailsRef.current?.contains(event.target)) {
        close();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelect = (code) => {
    detailsRef.current?.removeAttribute("open");
    router.push(pathname, { locale: code });
  };

  return (
    <details ref={detailsRef} className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-[20px] font-medium text-white transition hover:opacity-85 group-open:before:fixed group-open:before:inset-0 group-open:before:z-40 group-open:before:content-[''] [&::-webkit-details-marker]:hidden">
        <span className="flex flex-col items-start leading-tight">
          <span>Language</span>
          <span className="text-[11px] font-normal text-white/75">{activeLanguage}</span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
      </summary>

      <div
        className="absolute left-0 top-full z-50 mt-2 min-w-[170px] overflow-hidden rounded-md border border-gray-100 bg-white py-1 text-black shadow-xl"
        role="menu"
      >
        <div className="border-b border-gray-100 px-4 py-2 text-xs font-medium text-gray-500">
          {activeLanguage}
        </div>
        {languages.map((lang) => (
          <button
            key={lang.code}
            type="button"
            onClick={() => handleSelect(lang.code)}
            className={`block w-full px-4 py-2 text-left text-sm font-normal transition hover:bg-gray-100 ${
              lang.code === activeLocale ? "text-[#dc002b]" : "text-gray-700"
            }`}
            role="menuitem"
          >
            {lang.label}
          </button>
        ))}
      </div>
    </details>
  );
}
