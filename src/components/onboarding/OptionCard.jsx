// components/onboarding/OptionCard.jsx

import { Check } from "lucide-react";

const OptionCard = ({ label, selected, onClick, centered = false, muted = false }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex min-h-11 items-center gap-2 rounded-full border px-3 py-2
        text-xs font-semibold transition
        sm:min-h-12 sm:gap-3 sm:px-4 sm:py-2.5 sm:text-sm
        ${centered ? "mx-auto w-auto justify-center text-center" : "w-full"}
        ${
          selected
            ? "border-[#dc003d] bg-white text-black"
            : muted
              ? "border-gray-200 bg-white text-gray-400 hover:border-[#dc003d]/40"
              : "border-gray-200 bg-white text-gray-900 hover:border-[#dc003d]/40"
        }
      `}
    >
      <span
        className={`
          flex h-6 w-6 shrink-0 items-center justify-center rounded-full border
          sm:h-7 sm:w-7
          ${
            selected
              ? "border-[#dc003d] bg-[#dc003d] text-white"
              : "border-gray-200 bg-gray-100 text-transparent"
          }
        `}
      >
        <Check size={14} strokeWidth={3} className="sm:hidden" />
        <Check size={16} strokeWidth={3} className="hidden sm:block" />
      </span>

      <span className={centered ? "" : "flex-1 truncate pr-1 text-center sm:pr-7"}>
        {label}
      </span>
    </button>
  );
};

export default OptionCard;