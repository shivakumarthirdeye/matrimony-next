"use client";

import { useEffect, useState } from "react";
import { HeartHandshake } from "lucide-react";
import { useTranslations } from "next-intl";


const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const USER_APP_URL =
  process.env.NEXT_PUBLIC_ONBOARDING_APP_URL || "http://localhost:5173";

const AUTH_PATHS = ["/login"];

const getUserAppUrl = () => USER_APP_URL.replace(/\/$/, "");

const stripLocale = (pathname) => {
  const segments = pathname.split("/");
  const maybeLocale = segments[1];
  const supportedLocales = ["en", "kn", "hi", "ta", "te", "ml", "tcy", "kok", "kod"];
  if (supportedLocales.includes(maybeLocale)) {
    return "/" + segments.slice(2).join("/");
  }

  return pathname;
};

const shouldRedirect = () => {
  if (typeof window === "undefined") return false;

  const pathWithoutLocale = stripLocale(window.location.pathname) || "/";

  if (AUTH_PATHS.some((path) => pathWithoutLocale.startsWith(path))) {
    return false;
  }

  const target = new URL(getUserAppUrl());

  return (
    target.origin !== window.location.origin ||
    target.pathname !== window.location.pathname
  );
};

export default function UserSessionRedirect() {
  const t = useTranslations("Nav");
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    let ignore = false;

    const checkSession = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/v1/auth/me`, {
          credentials: "include",
        });

        if (!response.ok) return;

        const payload = await response.json().catch(() => null);

        if (!ignore && payload?.success !== false && shouldRedirect()) {
          setRedirecting(true);

          window.requestAnimationFrame(() => {
            window.location.replace(getUserAppUrl());
          });
        }
      } catch {
        // Visitors without a valid user session should stay on the main site.
      }
    };

    checkSession();

    return () => {
      ignore = true;
    };
  }, []);

  if (!redirecting) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#dc002b]"
      aria-live="polite"
      aria-label="Redirecting to your account"
    >
      <div className="flex flex-col items-center">
        {/* Logo */}
        <div className="relative flex h-28 w-56 items-center justify-center">
          <span className="absolute h-24 w-24 animate-ping rounded-full bg-white/15" />
          <span className="absolute h-28 w-28 rounded-full border border-white/20" />

          <div className="relative flex items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white">
              <HeartHandshake className="h-9 w-9 text-white" />
            </div>

            <div className="leading-none">
              <h1 className="text-3xl font-bold text-white">
                {t("brand.line1")}
              </h1>

              <p className="text-xl font-semibold text-white">
                {t("brand.line2")}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-5 h-1 w-44 overflow-hidden rounded-full bg-white/25">
          <div className="h-full w-1/2 animate-[session-progress_0.9s_ease-in-out_infinite] rounded-full bg-white" />
        </div>

        {/* Redirecting Text */}
        <p className="mt-6 text-base font-medium text-white/90">
          {t("redirecting")}
        </p>
      </div>
    </div>
  );
}
