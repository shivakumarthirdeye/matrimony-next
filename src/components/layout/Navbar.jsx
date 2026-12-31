"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import RegisterButton from "./RegisterButton";
import OnboardingModal from "../onboarding/OnboardingModal";
import { guardLaunchLink } from "@/components/launch/launchLock";
import LanguageDropdown from "@/components/layout/LanguageDropdown";

const WHITE_LOGO_URL = "https://matrimonys3-bucket.s3.ap-south-1.amazonaws.com/ui/white_logo.webp";

export default function NavBar() {
  const t = useTranslations("Nav");
  const [menuOpen, setMenuOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#dc002b] text-white">
      <nav className="mx-auto flex min-h-[88px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={t("brand.line1") + " " + t("brand.line2")}
          onClick={() => {
            setMenuOpen(false);
            window.scrollTo({ top: 0 });
          }}
        >
          <img
            src={WHITE_LOGO_URL}
            alt={t("brand.line1") + " " + t("brand.line2")}
            className="h-auto w-[140px] object-contain min-[340px]:w-[174px]"
          />
        </Link>

        <div className="ml-14 hidden flex-1 grid-cols-[1fr_1fr_1fr_auto] items-center gap-4 text-[20px] font-medium xl:grid">
          <Link href="/about" className="justify-self-center transition hover:opacity-85">
            {t("aboutUs")}
          </Link>

          <Link href="/help" className="justify-self-center transition hover:opacity-85">
            {t("help")}
          </Link>

          <div className="justify-self-center">
            <LanguageDropdown />
          </div>

          <div className="flex items-center justify-self-end gap-3">
            <Link
              href="/login"
              onClick={guardLaunchLink("login")}
              className="inline-flex h-12 min-w-[140px] items-center justify-center rounded-md border border-white px-6 text-[18px] font-medium transition hover:bg-white hover:text-[#dc002b]"
            >
              {t("login")}
            </Link>

            <RegisterButton />
          </div>
        </div>

        {/* Below xl the full links are hidden, so Login sits beside the menu
            button for quick access (it's also kept inside the menu). */}
        <div className="ml-auto flex items-center gap-2 xl:hidden">
          <Link
            href="/login"
            onClick={guardLaunchLink("login")}
            className="inline-flex h-9 items-center justify-center rounded-md border border-white px-3.5 text-[14px] font-medium transition hover:bg-white hover:text-[#dc002b] sm:h-10 sm:px-5 sm:text-[15px]"
          >
            {t("login")}
          </Link>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-md transition hover:bg-white/10"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-7 w-7" />}
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-3 w-[min(290px,calc(100vw-32px))] rounded-lg border border-white/15 bg-[#dc002b] p-4 shadow-xl">
                <div className="flex flex-col gap-4 text-[15px] font-medium">
                  <Link href="/about" onClick={() => setMenuOpen(false)}>
                    {t("aboutUs")}
                  </Link>

                  <Link href="/help" onClick={() => setMenuOpen(false)}>
                    {t("help")}
                  </Link>

                  <LanguageDropdown />

                  <Link
                    href="/login"
                    onClick={guardLaunchLink("login", () => setMenuOpen(false))}
                    className="flex h-11 w-full items-center justify-center rounded-md border border-white"
                  >
                    {t("login")}
                  </Link>

                  <RegisterButton
                    onRegister={() => {
                      setMenuOpen(false);
                      setRegisterOpen(true);
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Sign-up modal opened from the mobile menu lives here, outside the
          menu: the menu closes on any outside tap (including taps in the
          modal's dropdown lists, which render outside it), and the modal
          must not close with it. */}
      {registerOpen && (
        <OnboardingModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
      )}
    </header>
  );
}
