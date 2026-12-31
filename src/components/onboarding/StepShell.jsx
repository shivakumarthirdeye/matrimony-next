// components/onboarding/StepShell.jsx

import { useState } from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";

import OnboardingIcon from "@/assets/images/onboarding-icon.png";
import { Link } from "@/i18n/navigation"; // adjust this path if your navigation.js lives elsewhere

// Longer tail and a heavier stroke than lucide's ArrowLeft, to match the Figma.
const BackArrow = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M21.5 12H3" />
    <path d="M10 5 3 12l7 7" />
  </svg>
);

const StepShell = ({
  title,
  highlight,
  suffix,
  // Passed explicitly by the contact step. The English title check below is
  // kept only as a fallback for callers that do not pass it.
  children,
  onBack,
  onNext,
  onRequestClose,
  nextText,
  loading = false,
  showBack = true,
  showDisclaimer = false,
  showAgreement,
  progress = 0,
}) => {
  const t = useTranslations("onboarding");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const nextLabel = nextText || t("common.continue");

  const isContactDetailsScreen =
    String(title || "").trim().toLowerCase() === "contact" &&
    String(highlight || "").trim().toLowerCase() === "details";

  const shouldShowAgreement =
    showAgreement === true || isContactDetailsScreen;

  const handleNext = () => {
    if (loading) return;
    if (shouldShowAgreement && !agreedToTerms) return;
    onNext?.();
  };

  return (
    <div className="relative flex max-h-[100dvh] w-full flex-col bg-white text-gray-950 sm:h-auto sm:max-h-[90vh] sm:min-h-0 sm:max-w-3xl sm:rounded-2xl sm:shadow-2xl sm:overflow-hidden">

      {/* Progress bar */}
      <div className="shrink-0 px-4 pt-3.5 sm:px-6 sm:pt-8 md:px-8">
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#f3d9de] sm:h-2">
          <div
            className="h-full rounded-full bg-[#dc003d] transition-all duration-300 ease-out"
            style={{
              width: `${Math.min(100, Math.max(0, progress))}%`,
            }}
          />
        </div>

        <div className="relative mt-1 h-3.5 w-full sm:h-4">
          <span
            className="absolute -translate-x-1/2 text-[10px] font-medium text-gray-500 transition-all duration-300 ease-out sm:text-xs"
            style={{
              left: `${Math.min(97, Math.max(3, progress))}%`,
            }}
          >
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="relative shrink-0 px-4 pb-1 pt-1 sm:px-5 sm:pb-4 md:px-16">
        {showBack && (
          <button
            type="button"
            onClick={onBack}
            className="absolute left-4 top-1 flex h-8 w-8 items-center justify-center rounded-full text-gray-800 transition hover:bg-gray-100 sm:left-5 sm:h-9 sm:w-9 md:left-7"
            aria-label="Go back"
          >
            <BackArrow className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
          </button>
        )}

        <button
          type="button"
          onClick={onRequestClose}
          className="absolute right-4 top-1 flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 sm:right-5 sm:h-9 sm:w-9 md:right-7"
          aria-label="Close"
        >
          <X size={18} className="sm:hidden" />
          <X size={20} className="hidden sm:block" />
        </button>

        <div className="mx-auto mb-2 hidden h-16 w-16 items-center justify-center rounded-full border border-gray-200 bg-gray-50 sm:flex">
          <img
            src={OnboardingIcon.src || OnboardingIcon}
            alt=""
            className="h-10 w-10 object-contain"
          />
        </div>

        <h2 className="mt-7 text-center text-base font-semibold leading-tight text-black sm:mt-0 sm:text-2xl">
          {title}{" "}

          {highlight && (
            <span className="font-serif font-bold text-[#dc003d]">
              {highlight}
            </span>
          )}

          {suffix && <> {suffix}</>}
        </h2>
      </div>

      {/* Scrollable Content */}
      <div className="no-scrollbar max-h-[42dvh] overflow-y-auto px-5 py-2.5 sm:max-h-none sm:min-h-0 sm:flex-1 sm:px-8 sm:py-5 md:px-20 lg:px-24">
        {children}
      </div>

      {/* Footer */}
      <div className="shrink-0 bg-white px-4 py-2.5 sm:px-5 sm:py-4 md:px-16">

        {shouldShowAgreement && (
          <div className="mb-3 flex justify-center sm:mb-4">
            <label className="flex max-w-lg cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="h-4 w-4 shrink-0 cursor-pointer accent-[#dc003d]"
              />

              <span className="text-xs leading-relaxed text-gray-600 md:text-sm">
                {t("common.agreementPrefix")}{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="font-medium text-[#dc003d] hover:underline"
                > 
                  {t("common.privacyPolicy")}
                </Link>{" "}
                {t("common.and")}{" "}
                <Link
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="font-medium text-[#dc003d] hover:underline"
                >
                  {t("common.tc")}
                </Link>
              </span>
            </label>
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleNext}
            disabled={
              loading ||
              (shouldShowAgreement && !agreedToTerms)
            }
            className="flex h-10 w-full max-w-xs items-center justify-center gap-3 rounded-xl bg-[#dc003d] px-6 text-sm font-semibold text-white transition hover:bg-[#bd0034] disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-56 sm:max-w-none sm:w-auto sm:px-8"
          >
            {loading ? t("common.pleaseWait") : nextLabel}

            {!loading && (
              <span className="ml-1 text-xl">
                →
              </span>
            )}
          </button>
        </div>

        {showDisclaimer && (
          <div className="mt-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 sm:mt-3 sm:px-4 sm:py-3">
            <p className="text-[11px] font-medium leading-relaxed text-gray-700 sm:text-xs md:text-sm">
              <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#dc003d] text-xs text-white">
                !
              </span>

          {t("common.disclaimer")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StepShell;