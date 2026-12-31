"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import OnboardingModal from "../onboarding/OnboardingModal";
import { blockBeforeLaunch } from "../launch/launchLock";

// `onRegister`: when given, the caller owns the sign-up modal (used by the
// mobile menu, which unmounts on outside taps and would take the modal with it).
export default function RegisterButton({ onRegister }) {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="flex h-11 min-w-[136px] items-center justify-center whitespace-nowrap rounded-md bg-white px-4 text-[18px] font-medium text-[#dc002b] transition hover:bg-gray-100 lg:h-10 lg:min-w-[144px] lg:px-5 xl:h-12"
        onClick={() => {
          // Before launch: shows "Registration opens at launch" instead.
          if (blockBeforeLaunch("register")) return;
          if (onRegister) onRegister();
          else setOpen(true);
        }}
      >
        {t("registerFree")}
      </button>
      {open && <OnboardingModal open={open} onClose={() => setOpen(false)} />}
    </>
  );
}
