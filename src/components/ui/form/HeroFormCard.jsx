"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MoveRight } from "lucide-react";
import OnboardingModal, { getDefaultGenderForRelation } from "@/components/onboarding/OnboardingModal";
import { blockBeforeLaunch } from "@/components/launch/launchLock";
import motherTongueOptions from "@/components/onboarding/motherTongueOptions";
import Input from "./Input";
import Select from "./Select";

const PROFILE_FOR_OPTIONS = [
  "Myself",
  "My Son",
  "My Daughter",
  "My Brother",
  "My Sister",
  "My Relative",
  "My Friend",
];

// "Looking for a Bride" means the profile is for a man, and vice versa.
const LOOKING_FOR_BRIDE = "Bride(Girl)";
const LOOKING_FOR_GROOM = "Groom(Boy)";
const LOOKING_FOR_OPTIONS = [LOOKING_FOR_BRIDE, LOOKING_FOR_GROOM];
const lookingForFromGender = (gender) =>
  gender === "MALE" ? LOOKING_FOR_BRIDE : gender === "FEMALE" ? LOOKING_FOR_GROOM : "";
const genderFromLookingFor = (lookingFor) =>
  lookingFor === LOOKING_FOR_BRIDE ? "MALE" : lookingFor === LOOKING_FOR_GROOM ? "FEMALE" : "";

// Names: letters in any script (Kannada vowel signs are "marks"), spaces,
// dot, apostrophe and hyphen. Digits and other symbols can't be typed.
const MAX_NAME_LENGTH = 50;
const sanitizeName = (value) =>
  String(value || "")
    .replace(/[^\p{L}\p{M}\s.'-]/gu, "")
    .replace(/\s{2,}/g, " ")
    .replace(/^\s+/, "")
    .slice(0, MAX_NAME_LENGTH);
const hasLetter = (value) => /\p{L}/u.test(value);

// Indian mobile: digits only, 10 digits. A pasted +91 / 0 prefix is dropped.
const sanitizeMobile = (value) => {
  const raw = String(value || "");
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
};

// Indian mobile numbers are 10 digits starting with 6, 7, 8 or 9. Obvious
// dummy entries are refused: one digit repeated (9999999999), nine identical
// digits in a row (9000000000) or a straight run (9876543210, 6789012345).
const isRunningSequence = (digits) => {
  const steps = new Set();
  for (let i = 1; i < digits.length; i += 1) {
    steps.add((Number(digits[i]) - Number(digits[i - 1]) + 10) % 10);
  }
  return steps.size === 1 && (steps.has(1) || steps.has(9));
};
const isValidIndianMobile = (digits) =>
  /^[6-9]\d{9}$/.test(digits) && !/(\d)\1{8}/.test(digits) && !isRunningSequence(digits);

export default function HeroFormCard() {
  const t = useTranslations("Hero");
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    firstName: "",
    mobile: "",
    profileFor: "Myself",
    lookingFor: LOOKING_FOR_BRIDE,
    motherTongue: "Kannada",
  });

  const updateField = (event) => {
    const { name, value } = event.target;

    // Tell the member straight away when a full 10-digit number isn't a
    // real Indian mobile number.
    if (name === "mobile") {
      const mobile = sanitizeMobile(value);
      setErrors((prev) => ({
        ...prev,
        mobile: mobile.length === 10 && !isValidIndianMobile(mobile) ? t("invalidIndianMobile") : "",
      }));
    }

    setForm((prev) => {
      if (name === "firstName") return { ...prev, firstName: sanitizeName(value) };
      if (name === "mobile") return { ...prev, mobile: sanitizeMobile(value) };
      if (name === "profileFor") {
        // Son/Brother/... fix the gender, so "Looking For" follows it.
        const relationLookingFor = lookingForFromGender(getDefaultGenderForRelation(value));
        return {
          ...prev,
          profileFor: value,
          lookingFor: relationLookingFor || prev.lookingFor,
        };
      }
      return { ...prev, [name]: value };
    });
    if (name !== "mobile") setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // First name and mobile are required to start from this form (the
  // Register buttons open onboarding without them, unchanged).
  const validate = () => {
    const nextErrors = {};
    const name = form.firstName.trim();
    if (!name) nextErrors.firstName = t("nameRequired");
    else if (!hasLetter(name)) nextErrors.firstName = t("invalidName");
    if (!form.mobile) nextErrors.mobile = t("mobileRequired");
    else if (form.mobile.length !== 10) nextErrors.mobile = t("invalidMobile");
    else if (!isValidIndianMobile(form.mobile)) nextErrors.mobile = t("invalidIndianMobile");
    setErrors(nextErrors);

    // Take the member to the first field that needs attention.
    const firstInvalid = ["firstName", "mobile"].find((field) => nextErrors[field]);
    if (firstInvalid && typeof document !== "undefined") {
      document.getElementById(`hero-${firstInvalid}`)?.focus();
    }
    return !firstInvalid;
  };

  const startOnboarding = () => {
    if (!validate()) return;
    if (blockBeforeLaunch("register")) return;
    setOpen(true);
  };

  const onboardingValues = {
    firstName: form.firstName.trim().replace(/\s+/g, " "),
    mobile: form.mobile,
    profileFor: form.profileFor,
    motherTongue: form.motherTongue,
    // Relation decides first (My Son -> Male); otherwise "Looking For".
    gender: getDefaultGenderForRelation(form.profileFor) || genderFromLookingFor(form.lookingFor),
  };

  const title = t("title");
  const [firstWord, ...restWords] = title.split(" ");

  return (
    <>
      <div className="mx-auto w-full max-w-6xl rounded-lg sm:rounded-2xl bg-white px-2.5 py-3 shadow-[0_14px_35px_rgba(15,23,42,0.18)] sm:px-8 sm:py-8 md:px-10">
        <h1 className="mx-auto mb-2 sm:mb-4 max-w-full break-words text-center text-sm font-normal leading-tight text-black sm:text-2xl md:text-3xl">
          <span className="block font-serif text-lg font-bold leading-none text-[#dc1739] sm:inline sm:text-3xl md:text-5xl">
            {firstWord}
          </span>{" "}
          <span className="block sm:inline">{restWords.join(" ")}</span>
        </h1>

        <div className="grid w-full justify-between grid-cols-1 gap-y-1.5 sm:gap-y-4 gap-x-8 md:grid-cols-2 xl:grid-cols-[repeat(3,minmax(0,260px))]">
          <div>
            <Input
              label={t("firstName")}
              id="hero-firstName"
              name="firstName"
              required
              error={Boolean(errors.firstName)}
              value={form.firstName}
              onChange={updateField}
              placeholder={t("firstNamePlaceholder")}
              autoComplete="given-name"
              maxLength={MAX_NAME_LENGTH}
            />
            {errors.firstName ? (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.firstName}</p>
            ) : null}
          </div>
          <div>
            <Input
              label={t("mobileNumber")}
              id="hero-mobile"
              name="mobile"
              required
              error={Boolean(errors.mobile)}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={form.mobile}
              onChange={updateField}
              placeholder="9876543210"
              prefix="+91"
            />
            {errors.mobile ? (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.mobile}</p>
            ) : null}
          </div>

          <Select
            label={t("profileFor")}
            name="profileFor"
            value={form.profileFor}
            onChange={updateField}
            accent
            options={PROFILE_FOR_OPTIONS}
          />
          <Select
            label={t("lookingFor")}
            name="lookingFor"
            value={form.lookingFor}
            onChange={updateField}
            accent
            options={LOOKING_FOR_OPTIONS}
          />
          <Select
            label={t("motherTongue")}
            name="motherTongue"
            value={form.motherTongue}
            onChange={updateField}
            options={motherTongueOptions}
          />

          <div className="flex min-w-0 items-end">
            <button
              type="button"
              onClick={startOnboarding}
              className="flex h-8 sm:h-11 w-full items-center justify-center gap-1.5 sm:gap-3 rounded-md sm:rounded-lg bg-[#dc002b] px-3 sm:px-5 text-xs sm:text-base font-semibold text-white transition hover:bg-[#bd0034] focus:outline-none focus:ring-2 focus:ring-[#dc003d]/25"
            >
              {t("letsBegin")}
              <MoveRight size={14} strokeWidth={2} className="sm:hidden" />
              <MoveRight size={24} strokeWidth={2} className="hidden sm:block" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <OnboardingModal
          open={open}
          onClose={() => setOpen(false)}
          initialValues={onboardingValues}
        />
      )}
    </>
  );
}
