"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CalendarClock, X } from "lucide-react";
import { LAUNCH_AT } from "@/lib/launch";
import { LAUNCH_LOCK_EVENT } from "./launchLock";
import { formatLaunchDate } from "./useBeforeLaunch";

// The "opens at launch" popup shown when someone taps Login or Register
// before the site goes live. Mounted once in the layout; any button opens
// it through blockBeforeLaunch().
export default function LaunchLockDialog() {
  const t = useTranslations("LaunchLock");
  const locale = useLocale();
  const [kind, setKind] = useState(null);

  useEffect(() => {
    const onLocked = (event) => setKind(event.detail?.kind === "login" ? "login" : "register");
    window.addEventListener(LAUNCH_LOCK_EVENT, onLocked);
    return () => window.removeEventListener(LAUNCH_LOCK_EVENT, onLocked);
  }, []);

  useEffect(() => {
    if (!kind) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setKind(null);
    };
    window.addEventListener("keydown", onKey);
    // Still open when the countdown ends: close it, the buttons work now.
    const untilLaunch = LAUNCH_AT ? LAUNCH_AT - Date.now() : 0;
    const timer = untilLaunch > 0 ? window.setTimeout(() => setKind(null), untilLaunch) : null;
    return () => {
      window.removeEventListener("keydown", onKey);
      if (timer) window.clearTimeout(timer);
    };
  }, [kind]);

  if (!kind) return null;

  const isLogin = kind === "login";
  const date = formatLaunchDate(locale);

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="launch-lock-title"
      onClick={() => setKind(null)}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl bg-white px-6 pb-6 pt-8 text-center shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setKind(null)}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-md text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          aria-label={t("ok")}
        >
          <X size={18} />
        </button>

        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#fdecef] text-[#D20236]">
          <CalendarClock size={28} />
        </span>

        <h2 id="launch-lock-title" className="mt-4 text-xl font-bold text-gray-950">
          {isLogin ? t("loginTitle") : t("registerTitle")}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
          {isLogin ? t("loginMessage") : t("registerMessage")}
        </p>
        {date ? (
          <p className="mt-4 inline-flex rounded-full bg-[#fdecef] px-4 py-1.5 text-sm font-semibold text-[#D20236]">
            {t("opensOn", { date })}
          </p>
        ) : null}

        <button
          type="button"
          onClick={() => setKind(null)}
          className="mt-6 flex h-11 w-full items-center justify-center rounded-md bg-[#D20236] text-[15px] font-semibold text-white transition hover:bg-[#b5022f]"
        >
          {t("ok")}
        </button>
      </div>
    </div>
  );
}
