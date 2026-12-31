"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { getOnboardingLangParam } from "@/lib/onboardingLanguage";
import { API_ORIGIN } from "@/lib/apiConfig";

const API_BASE_URL = `${API_ORIGIN}/api/v1/auth`;

const USER_APP_URL =
  process.env.NEXT_PUBLIC_ONBOARDING_APP_URL || "http://localhost:5173";

// Two-minute resend countdown for login OTPs.
const OTP_RESEND_SECONDS = 120;

const authApi = async (endpoint, body) => {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok || data?.success === false) {
    const error = new Error(data?.message || "Something went wrong");
    error.data = data;
    throw error;
  }

  return data;
};

function LoginContent() {
  const t = useTranslations("login");
  const searchParams = useSearchParams();

  // --------------------------------------------------
  // MULTI-LANGUAGE TEXT FOR MARQUEE
  // --------------------------------------------------

  const imageTextLanguages = [
    "ಶುಭ ಕಲ್ಯಾಣ", // Kannada
    "Shubha Kalyana", // English
    "शुभा कल्याणा", // Hindi
    "శుభ కళ్యాణం", // Telugu
    "சுப கல்யாணம்", // Tamil
    "ശുഭ കല്യാണം", // Malayalam
  ];

  // --------------------------------------------------
  // LOGIN STATE
  // --------------------------------------------------

  const [step, setStep] = useState("mobile");
  const [showReviewNotice, setShowReviewNotice] = useState(false);
  const [bypassOtp, setBypassOtp] = useState("");
  // mobile | otp

  const [mobile, setMobile] = useState(
    searchParams.get("mobile") || ""
  );

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  // Matches the server's own 60s OTP resend window, so the button can't be
  // pressed into a "Please wait N seconds" error.
  const [resendCooldown, setResendCooldown] = useState(0);
  const [error, setError] = useState("");

  const clearError = () => setError("");

  // --------------------------------------------------
  // REDIRECT
  // --------------------------------------------------

  const redirectToUserApp = (path = "/", params = {}) => {
    const url = new URL(
      `${USER_APP_URL.replace(/\/$/, "")}${path}`
    );

    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        url.searchParams.set(key, value);
      }
    });

    // Carry the chosen language into the onboarding app.
    url.searchParams.set("lang", getOnboardingLangParam());

    window.location.href = url.toString();
  };

  // --------------------------------------------------
  // AUTH ERROR HANDLING
  // --------------------------------------------------

  useEffect(() => {
    if (resendCooldown <= 0) return undefined;

    const timer = window.setInterval(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const handleAuthError = (err) => {
    const data = err?.data || {};

    // Under review: the onboarding page would show a progress bar, which
    // reads as "unfinished". A plain message is clearer.
    if (data.action === "REVIEW_PENDING") {
      setShowReviewNotice(true);
      return;
    }

    if (data.action === "NOT_APPROVED" && data.onboardingStep) {
      redirectToUserApp("/onboarding", {
        step: data.onboardingStep,
        token: data.onboardingToken,
        userId: data.userId,
      });

      return;
    }

    setError(
      err?.status === 404 || /not found/i.test(err?.message || "")
        ? `${err.message}. ${t("kindlySignUp")}`
        : err.message,
    );
  };

  // --------------------------------------------------
  // MOBILE / EMAIL VALIDATION
  // --------------------------------------------------

  const validateMobile = () => {
    if (!mobile.trim()) {
      setError(t("errors.mobileRequired"));
      return false;
    }

    const isEmail = mobile.includes("@");

    if (isEmail) {
      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          mobile.trim()
        )
      ) {
        setError(t("errors.invalidEmail"));
        return false;
      }
    } else {
      if (!/^\d{10}$/.test(mobile.trim())) {
        setError(t("errors.invalidMobile"));
        return false;
      }
    }

    return true;
  };

  // --------------------------------------------------
  // SEND LOGIN OTP
  // --------------------------------------------------

  const sendLoginOtp = async () => {
    clearError();

    if (!validateMobile()) return;

    try {
      setLoading(true);

      const response = await authApi("/login/otp/send", {
        mobile,
      });

      // Temporary: while SMS is unavailable the server returns the code.
      setBypassOtp(response?.data?.bypassOtp || "");
      setStep("otp");
      setResendCooldown(OTP_RESEND_SECONDS);
    } catch (err) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // VERIFY LOGIN OTP
  // --------------------------------------------------

  const verifyLoginOtp = async (e) => {
    e.preventDefault();

    clearError();

    if (!otp.trim()) {
      setError(t("errors.otpRequired"));
      return;
    }

    try {
      setLoading(true);

      await authApi("/login/otp/verify", {
        mobile,
        code: otp,
      });

      redirectToUserApp("/");
    } catch (err) {
      handleAuthError(err);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <main className="min-h-screen bg-[#fff7f9]">
      {/* Inline styles for keyframe marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 18s linear infinite;
        }
      `}</style>

      <section className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 content-start items-start gap-5 px-5 pt-6 pb-8 md:grid-cols-2 md:content-normal md:gap-10 md:px-5 md:pt-14">

        {/* ==================================================
            MOBILE TITLE -- phones read title, photo, then fields.
            Desktop keeps the heading inside the form column.
        ================================================== */}

        <div className="order-1 flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() =>
              step === "otp" ? setStep("mobile") : redirectToUserApp("/")
            }
            className="text-gray-800 transition hover:text-[#d9043d]"
            aria-label={step === "otp" ? "Go back" : "Go to home"}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
          </button>

          <h1 className="text-3xl font-bold leading-tight text-[#d9043d]">
            {step === "otp" ? t("logInWithOtpTitle") : t("welcomeBack")}
          </h1>
        </div>

        {/* ==================================================
            LOGIN FORM
        ================================================== */}

        <div className="order-3 mt-5 md:order-1 md:mt-0">
          <div className="mx-auto w-full max-w-md p-0 md:p-8">

            {/* ================= MOBILE STEP ================= */}

            {step === "mobile" && (
              <>
                <div className="mb-14 hidden items-center gap-3 md:flex">
                  <button
                    type="button"
                    onClick={() => redirectToUserApp("/")}
                    className="text-gray-800 transition hover:text-[#d9043d]"
                    aria-label="Go to home"
                  >
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                      />
                    </svg>
                  </button>

                  <h1 className="text-5xl font-bold leading-tight text-[#d9043d] md:text-5xl">
                    {t("welcomeBack")}
                  </h1>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendLoginOtp();
                  }}
                  className="space-y-5"
                >
                  <Input
                    value={mobile}
                    onChange={setMobile}
                    placeholder={t(
                      "mobileOrEmailPlaceholder"
                    )}
                  />

                  <Button loading={loading}>
                    {loading
                      ? t("pleaseWait")
                      : t("logInWithOtp")}
                  </Button>
                </form>
              </>
            )}

            {/* ================= OTP STEP ================= */}

            {step === "otp" && (
              <>
                <div className="mb-3 hidden items-center gap-3 md:flex">
                  <button
                    type="button"
                    onClick={() => setStep("mobile")}
                    className="text-gray-800 transition hover:text-[#d9043d]"
                    aria-label="Go back"
                  >
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                      />
                    </svg>
                  </button>

                  <h1 className="text-4xl font-bold leading-tight text-[#d9043d] md:text-5xl">
                    {t("logInWithOtpTitle")}
                  </h1>
                </div>

                <p className="mb-8 text-sm text-gray-600">
                  {t("otpSentTo", {
                    mobile: mobile.includes("@") ? mobile : `+91 ${mobile}`,
                  })}
                </p>

                {bypassOtp ? (
                  <div className="mb-5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-center">
                    <p className="text-xs font-medium text-amber-800">
                      SMS service is temporarily unavailable. Please use this code:
                    </p>
                    <p className="mt-1 text-2xl font-bold tracking-[0.3em] text-[#d9043d]">
                      {bypassOtp}
                    </p>
                  </div>
                ) : null}

                <form
                  onSubmit={verifyLoginOtp}
                  className="space-y-5"
                >
                  <SegmentedCodeInput
                    value={otp}
                    onChange={setOtp}
                    label={t("enterOtp")}
                    length={6}
                    maxLength={6}
                  />

                  <Button loading={loading}>
                    {loading
                      ? t("verifying")
                      : t("logIn")}
                  </Button>
                </form>

                <button
                  type="button"
                  onClick={sendLoginOtp}
                  disabled={loading || resendCooldown > 0}
                  className="mt-4 text-sm font-medium text-[#d9043d] disabled:cursor-not-allowed disabled:text-gray-400"
                >
                  {resendCooldown > 0
                    ? `${t("resendOtp")} (${resendCooldown}s)`
                    : t("resendOtp")}
                </button>
              </>
            )}

            {/* ============ PROFILE UNDER REVIEW ============ */}

            {showReviewNotice && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
                <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
                  <h2 className="text-lg font-bold text-gray-950">
                    {t("reviewTitle")}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {t("reviewBody")}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {t("reviewThanks")}
                  </p>

                  <button
                    type="button"
                    onClick={() => setShowReviewNotice(false)}
                    className="mt-6 h-11 w-full rounded-xl bg-[#d9043d] text-sm font-semibold text-white transition hover:bg-[#b80334]"
                  >
                    {t("ok")}
                  </button>
                </div>
              </div>
            )}

            {/* ================= ERROR ================= */}

            {error && (
              <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* ==================================================
            COUPLE IMAGE WITH AUTOSCROLLING TEXT
        ================================================== */}

        <div className="order-2 md:order-2">
          <div className="relative mx-auto h-[210px] max-w-md overflow-hidden rounded-[28px] shadow-2xl sm:h-[280px] md:h-[520px]">

            <img
              src="/login-couple.webp"
              alt="Matrimony couple"
              className="-mt-1 absolute inset-0 h-full w-full object-cover object-top md:object-center"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

            {/* ==================================================
                AUTOSCROLLING MARQUEE TEXT
            ================================================== */}

            <div className="absolute inset-x-0 bottom-3 z-10 overflow-hidden py-2 text-white md:bottom-6">
              <div className="animate-marquee whitespace-nowrap">
                {/* Render full array twice to make the loop infinite and seamless */}
                {[...imageTextLanguages, ...imageTextLanguages].map(
                  (text, idx) => (
                    <span
                      key={idx}
                      className="mx-4 text-lg font-semibold tracking-wide sm:mx-5 sm:text-xl md:mx-6 md:text-3xl"
                    >
                      {text}
                    </span>
                  )
                )}
              </div>
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}

// ==========================================================
// INPUT COMPONENT
// ==========================================================

function Input({
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength,
}) {
  return (
    <input
      type={type}
      value={value}
      maxLength={maxLength}
      placeholder={placeholder}
      onChange={(e) => {
        const val = e.target.value;

        const isNumeric = /^\d*$/.test(val);

        onChange(
          isNumeric
            ? val.slice(0, 10)
            : val.toLowerCase()
        );
      }}
      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#d9043d] focus:ring-2 focus:ring-[#d9043d]/20"
    />
  );
}

// ==========================================================
// OTP INPUT
// ==========================================================

function SegmentedCodeInput({
  value,
  onChange,
  label,
  length = 6,
  maxLength = 6,
}) {
  const chars = value
    .padEnd(length, " ")
    .slice(0, length)
    .split("");

  return (
    <label className="block">
      <span className="mb-3 block text-sm font-semibold text-gray-800">
        {label}
      </span>

      <div className="relative">
        <input
          value={value}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={maxLength}
          onChange={(event) =>
            onChange(
              event.target.value
                .replace(/\D/g, "")
                .slice(0, maxLength)
            )
          }
          className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
          aria-label={label}
        />

        <div className="flex gap-3">
          {chars.map((char, index) => (
            <div
              key={index}
              className="flex h-12 flex-1 items-center justify-center rounded-xl border border-gray-200 bg-white text-xl font-semibold text-gray-950"
            >
              {char.trim() ? "*" : ""}
            </div>
          ))}
        </div>
      </div>
    </label>
  );
}

// ==========================================================
// BUTTON
// ==========================================================

function Button({ children, loading }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full rounded-xl bg-[#d9043d] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#bd0035] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {children}
    </button>
  );
}

// ==========================================================
// LOGIN PAGE
// ==========================================================

const LoginLoading = () => (
  <main className="flex min-h-screen items-center justify-center bg-[#fff7f9] text-sm font-medium text-gray-700">
    Loading...
  </main>
);

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginLoading />}>
      <LoginContent />
    </Suspense>
  );
}
