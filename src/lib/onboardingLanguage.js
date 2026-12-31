// The onboarding web app is translated into these three languages only; any
// other locale falls back to English there.
const ONBOARDING_LANGUAGES = ["en", "kn", "hi"];

/**
 * The language to hand over to the onboarding web app, taken from the locale
 * in the current URL (e.g. /kn/login -> "kn").
 */
export const getOnboardingLangParam = () => {
  if (typeof window === "undefined") return "en";

  const segment = window.location.pathname.split("/")[1];
  return ONBOARDING_LANGUAGES.includes(segment) ? segment : "en";
};

export default getOnboardingLangParam;
