"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { getOnboardingLangParam } from "@/lib/onboardingLanguage";
import StepShell from "./StepShell";
import OptionCard from "./OptionCard";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";
import SearchableSelect from "./SearchableSelect";
import motherTongueOptions from "./motherTongueOptions";

import {
  getCaste,
  getReligions,
  registerOnboardingUser,
  sendMobileOtp,
  verifyMobileOtp,
  sendEmailOtp,
  verifyEmailOtp,
} from "./onboardingApi";

const ONBOARDING_APP_URL =
  process.env.NEXT_PUBLIC_ONBOARDING_APP_URL || "http://localhost:5173";

const initialForm = {
  userId: "",
  profileFor: "",
  gender: "",
  lookingFor: "",
  firstName: "",
  lastName: "",
  dob: "",
  religion: "",
  caste: "",
  subCaste: "",
  livingIn: "",
  motherTongue: "",
  mobile: "",
  email: "",
};

// Only the labels are translated; the values sent to the server stay as-is.
const profileForOptions = [
  { value: "Myself", labelKey: "step0.myself" },
  { value: "My Son", labelKey: "step0.mySon" },
  { value: "My Daughter", labelKey: "step0.myDaughter" },
  { value: "My Sister", labelKey: "step0.mySister" },
  { value: "My Brother", labelKey: "step0.myBrother" },
  { value: "My Friend", labelKey: "step0.myFriend" },
];

const otherRelationOptions = [
  "My Relative",
  "My Uncle",
  "My Aunt",
  "My Niece",
  "My Nephew",
  "My Cousin",
  "My Grandfather",
  "My Grandmother",
  "My Guardian",
];

const genderOptions = [
  { labelKey: "step0.male", value: "MALE" },
  { labelKey: "step0.female", value: "FEMALE" },
];

export const getDefaultGenderForRelation = (relation) => {
  const maleRelations = [
    "My Son",
    "My Brother",
    "My Nephew",
    "My Grandfather",
  ];

  const femaleRelations = [
    "My Daughter",
    "My Sister",
    "My Niece",
    "My Grandmother",
  ];

  if (maleRelations.includes(relation)) return "MALE";
  if (femaleRelations.includes(relation)) return "FEMALE";

  return "";
};

const getLookingForFromGender = (gender) => {
  if (gender === "MALE") return "Groom";
  if (gender === "FEMALE") return "Bride";
  return "";
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateDobParts = (day, month, year) => {
  const dd = parseInt(day, 10);
  const mm = parseInt(month, 10);
  const yy = parseInt(year, 10);

  if (!dd || !mm || !yy) {
    return { error: "Date of birth is required" };
  }

  if (mm < 1 || mm > 12) {
    return { error: "Month must be between 1 and 12" };
  }

  const currentYear = new Date().getFullYear();

  if (yy < 1900 || yy > currentYear) {
    return { error: "Enter a valid year" };
  }

  const daysInMonth = new Date(yy, mm, 0).getDate();

  if (dd < 1 || dd > daysInMonth) {
    return {
      error: `Day must be between 1 and ${daysInMonth} for the selected month`,
    };
  }

  const dob = `${yy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(
    2,
    "0",
  )}`;

  const parsed = new Date(dob);
  const today = new Date();

  if (parsed > today) {
    return { error: "Date of birth cannot be in the future" };
  }

  let age = today.getFullYear() - parsed.getFullYear();
  const mDiff = today.getMonth() - parsed.getMonth();

  if (
    mDiff < 0 ||
    (mDiff === 0 && today.getDate() < parsed.getDate())
  ) {
    age--;
  }

  if (age < 18) {
    return { error: "You must be at least 18 years old" };
  }

  return { dob };
};

const getCurrentAge = (dobString) => {
  if (!dobString) return null;

  const dob = new Date(dobString);
  const today = new Date();

  if (Number.isNaN(dob.getTime()) || dob > today) {
    return null;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months -= 1;

    const prevMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0,
    );

    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years,
    months,
    days,
  };
};

const getResponseData = (response) => response?.data || response || {};

const buildOnboardingRedirectUrl = ({
  action,
  onboardingStep,
  onboardingToken,
  userId,
  completedSteps,
}) => {
  const basePath =
    action === "REVIEW_PENDING"
      ? "/onboarding/review"
      : "/onboarding";

  const url = new URL(
    `${ONBOARDING_APP_URL.replace(/\/$/, "")}${basePath}`,
  );

  if (onboardingStep) {
    url.searchParams.set("step", onboardingStep);
  }

  if (onboardingToken) {
    url.searchParams.set("token", onboardingToken);
  }

  if (userId) {
    url.searchParams.set("userId", userId);
  }

  if (completedSteps !== undefined) {
    url.searchParams.set("completedSteps", String(completedSteps));
  }

  // Carry the language the user picked on this site into the onboarding app.
  url.searchParams.set("lang", getOnboardingLangParam());

  return url.toString();
};

const buildLoginRedirectUrl = (mobile) => {
  if (typeof window === "undefined") return "/login";

  const url = new URL("/login", window.location.origin);

  if (mobile) {
    url.searchParams.set("mobile", mobile);
  }

  return url.toString();
};

const setPendingOnboardingCookie = () => {
  if (typeof window === "undefined") return;

  const oneWeek = 60 * 60 * 24 * 7;

  const baseCookie = `pendingOnboarding=true; path=/; max-age=${oneWeek}; SameSite=Lax`;

  if (window.location.hostname === "localhost") {
    document.cookie = baseCookie;
    return;
  }

  const parts = window.location.hostname.split(".");
  const parentDomain =
    parts.length > 2
      ? `.${parts.slice(-2).join(".")}`
      : "";

  document.cookie = parentDomain
    ? `${baseCookie}; domain=${parentDomain}`
    : baseCookie;
};

const DRAFT_KEY = "onboardingModalDraft";
const STEP_KEY = "onboardingModalStep";

const getStoredDraft = (fallback) => {
  if (typeof window === "undefined") return fallback;

  try {
    const stored = window.sessionStorage.getItem(DRAFT_KEY);

    if (!stored) return fallback;

    return {
      ...fallback,
      ...JSON.parse(stored),
    };
  } catch {
    return fallback;
  }
};

const getStoredStep = () => {
  if (typeof window === "undefined") return 0;

  const stored = Number(
    window.sessionStorage.getItem(STEP_KEY),
  );

  return Number.isFinite(stored) && stored >= 0 && stored <= 3
    ? stored
    : 0;
};

const OnboardingModal = ({
  open,
  onClose,
  initialValues,
}) => {
  const t = useTranslations("onboarding");
  // Temporary: shown only while the SMS bypass is switched on server-side.
  const [bypassOtp, setBypassOtp] = useState("");
  const [showReviewNotice, setShowReviewNotice] = useState(false);
  const [step, setStep] = useState(getStoredStep);

  const [form, setForm] = useState(() => {
    // Opened from the landing-page form: its values are what the member
    // just typed, so they win over an old draft that never got past the
    // first screen; a draft further along is resumed and only its empty
    // fields are filled from the landing form. The relation's gender rule
    // (e.g. My Son -> Male) also applies to the prefilled relation.
    if (initialValues) {
      const nonEmpty = (values) =>
        Object.fromEntries(
          Object.entries(values || {}).filter(
            ([, value]) => value !== undefined && value !== null && String(value).trim() !== "",
          ),
        );
      const prefill = nonEmpty(initialValues);
      const draft = getStoredDraft({});
      const nextForm =
        getStoredStep() > 0
          ? { ...initialForm, ...prefill, ...nonEmpty(draft) }
          : { ...initialForm, ...draft, ...prefill };
      const gender =
        nextForm.gender || getDefaultGenderForRelation(nextForm.profileFor);

      return {
        ...nextForm,
        gender,
        lookingFor: getLookingForFromGender(gender),
      };
    }

    const nextForm = {
      ...initialForm,
      ...getStoredDraft({}),
    };

    return {
      ...nextForm,
      lookingFor: getLookingForFromGender(nextForm.gender),
    };
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [castes, setCastes] = useState([]);
  const [religionOptions, setReligionOptions] = useState([]);

  const [dobParts, setDobParts] = useState({
    day: "",
    month: "",
    year: "",
  });

  const [showOtherRelations, setShowOtherRelations] =
    useState(false);

  const [confirmClose, setConfirmClose] = useState(false);

  const [isCustomCaste, setIsCustomCaste] = useState(false);
  const [isCustomSubCaste, setIsCustomSubCaste] =
    useState(false);

  const getStoredVerification = () => {
    if (typeof window === "undefined") {
      return {
        mobileVerified: false,
        emailVerified: false,
      };
    }

    try {
      const stored = window.sessionStorage.getItem(
        "onboardingModalVerification",
      );

      return stored
        ? JSON.parse(stored)
        : {
            mobileVerified: false,
            emailVerified: false,
          };
    } catch {
      return {
        mobileVerified: false,
        emailVerified: false,
      };
    }
  };

  const [mobileOtpSent, setMobileOtpSent] = useState(false);
  const [mobileOtpValue, setMobileOtpValue] = useState("");

  const [mobileVerified, setMobileVerified] = useState(
    () => getStoredVerification().mobileVerified,
  );

  const [mobileSending, setMobileSending] = useState(false);
  const [mobileVerifying, setMobileVerifying] =
    useState(false);

  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtpValue, setEmailOtpValue] = useState("");

  const [emailVerified, setEmailVerified] = useState(
    () => getStoredVerification().emailVerified,
  );

  const [emailSending, setEmailSending] = useState(false);
  const [emailVerifying, setEmailVerifying] =
    useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.sessionStorage.setItem(
      "onboardingModalVerification",
      JSON.stringify({
        mobileVerified,
        emailVerified,
      }),
    );
  }, [mobileVerified, emailVerified]);

  const [mobileCooldown, setMobileCooldown] = useState(0);
  const [emailCooldown, setEmailCooldown] = useState(0);

  useEffect(() => {
    if (mobileCooldown <= 0) return undefined;

    const timer = window.setInterval(() => {
      setMobileCooldown((prev) =>
        Math.max(0, prev - 1),
      );
    }, 1000);

    return () => window.clearInterval(timer);
  }, [mobileCooldown > 0]);

  useEffect(() => {
    if (emailCooldown <= 0) return undefined;

    const timer = window.setInterval(() => {
      setEmailCooldown((prev) =>
        Math.max(0, prev - 1),
      );
    }, 1000);

    return () => window.clearInterval(timer);
  }, [emailCooldown > 0]);

  const TOTAL_ONBOARDING_STEPS = 16;

  const progress =
    (step / TOTAL_ONBOARDING_STEPS) * 100;

  useEffect(() => {
    if (!open) return;

    let ignore = false;

    const fetchCastes = async () => {
      try {
        const [res, religionRes] = await Promise.all([
          getCaste(),
          getReligions(),
        ]);

        if (!ignore) {
          setCastes(res?.data?.castes || []);
          setReligionOptions(
            religionRes?.data?.religions || [],
          );
        }
      } catch (error) {
        if (!ignore) {
          setErrors((prev) => ({
            ...prev,
            casteList:
              "Unable to load caste list. Please try again.",
          }));
        }
      }
    };

    fetchCastes();

    return () => {
      ignore = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () =>
      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );
  }, [open, onClose]);

  const selectedCaste = useMemo(() => {
    return castes.find(
      (item) => item._id === form.caste,
    );
  }, [castes, form.caste]);

  const visibleCastes = useMemo(
    () =>
      form.religion
        ? castes.filter(
            (item) =>
              item.religion === form.religion,
          )
        : castes,
    [castes, form.religion],
  );

  if (!open) return null;

  const updateField = (name, value) => {
    const nextValue =
      name === "mobile"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setForm((prev) => {
      let next;

      if (name === "caste") {
        const caste = castes.find(
          (item) => item._id === nextValue,
        );

        next = {
          ...prev,
          caste: nextValue,
          religion:
            caste?.religion || prev.religion,
          subCaste: "",
        };
      } else if (name === "religion") {
        const currentCaste = castes.find(
          (item) => item._id === prev.caste,
        );

        const keepCaste =
          !currentCaste ||
          currentCaste.religion === nextValue;

        next = {
          ...prev,
          religion: nextValue,
          caste: keepCaste ? prev.caste : "",
          subCaste: keepCaste
            ? prev.subCaste
            : "",
        };
      } else if (name === "gender") {
        next = {
          ...prev,
          gender: nextValue,
          lookingFor:
            getLookingForFromGender(nextValue),
        };
      } else {
        next = {
          ...prev,
          [name]: nextValue,
        };
      }

      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(
          DRAFT_KEY,
          JSON.stringify(next),
        );
      }

      return next;
    });

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      api: "",
      ...(name === "caste"
        ? {
            subCaste: "",
            religion: "",
          }
        : {}),
      ...(name === "religion"
        ? {
            caste: "",
            subCaste: "",
          }
        : {}),
      ...(name === "gender"
        ? {
            lookingFor: "",
          }
        : {}),
    }));
  };

  const validateStep = () => {
    const nextErrors = {};

    if (step === 0) {
      if (!form.profileFor) {
        nextErrors.profileFor =
          "Profile for is required";
      }

      if (!form.gender) {
        nextErrors.gender =
          "Gender is required";
      }

      if (
        form.gender &&
        !getLookingForFromGender(form.gender)
      ) {
        nextErrors.lookingFor =
          "Looking for could not be derived";
      }
    }

    if (step === 1) {
      if (!form.firstName.trim()) {
        nextErrors.firstName =
          "First name is required";
      }

      if (!form.lastName.trim()) {
        nextErrors.lastName =
          "Last name is required";
      }

      const dobResult = validateDobParts(
        dobParts.day,
        dobParts.month,
        dobParts.year,
      );

      if (dobResult.error) {
        nextErrors.dob = dobResult.error;
      } else if (
        dobResult.dob !== form.dob
      ) {
        setForm((prev) => ({
          ...prev,
          dob: dobResult.dob,
        }));
      }
    }

    if (step === 2) {
      if (!mobileVerified) {
        nextErrors.mobile =
          "Please verify your mobile number";
      }
    }

    if (step === 3) {
      if (!form.religion.trim()) {
        nextErrors.religion =
          "Religion is required";
      }

      if (!form.caste) {
        nextErrors.caste =
          "Caste is required";
      }

      if (!form.livingIn.trim()) {
        nextErrors.livingIn =
          "Living in is required";
      }

      if (!form.motherTongue.trim()) {
        nextErrors.motherTongue =
          "Mother tongue is required";
      }
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const persistOnboardingHandoff = ({
    onboardingToken,
    userId,
    onboardingStep,
  }) => {
    setPendingOnboardingCookie();

    if (typeof window === "undefined") return;

    if (userId) {
      localStorage.setItem(
        "onboardingUserId",
        userId,
      );
    }

    if (onboardingToken) {
      localStorage.setItem(
        "onboardingToken",
        onboardingToken,
      );
    }

    if (onboardingStep) {
      localStorage.setItem(
        "onboardingStep",
        onboardingStep,
      );
    }
  };

  const redirectToOnboarding = (response) => {
    const data = getResponseData(response);

    const onboardingToken =
      data?.onboardingToken ||
      data?.token;

    const userId =
      data?.userId ||
      data?._id ||
      data?.id;

    const onboardingStep =
      data?.onboardingStep;

    const action = data?.action;

    if (!onboardingToken && !userId) {
      setErrors({
        api:
          "Registration completed, but redirect details were not returned.",
      });

      return;
    }

    persistOnboardingHandoff({
      onboardingToken,
      userId,
      onboardingStep,
    });

    if (typeof window !== "undefined") {
      window.location.href =
        buildOnboardingRedirectUrl({
          action,
          onboardingStep,
          onboardingToken,
          userId,
          completedSteps: 4,
        });
    }
  };

  const submitRegistration = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setErrors({});

      const payload = {
        ...form,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        religion: form.religion.trim(),
        motherTongue:
          form.motherTongue.trim(),
        lookingFor:
          getLookingForFromGender(
            form.gender,
          ),
        // Only carry a verified email through -- an email that was typed
        // but never OTP-confirmed is discarded, same as if it were skipped.
        email: emailVerified
          ? form.email.trim()
          : "",
        isCustomCaste,
      };

      const res =
        await registerOnboardingUser(
          payload,
        );

      if (typeof window !== "undefined") {
        window.sessionStorage.removeItem(
          DRAFT_KEY,
        );

        window.sessionStorage.removeItem(
          STEP_KEY,
        );

        window.sessionStorage.removeItem(
          "onboardingModalVerification",
        );
      }

      redirectToOnboarding(res);
    } catch (error) {
      console.error(
        "Registration submit error:",
        error,
      );

      const responseData =
        error?.response?.data;

      const action =
        responseData?.action;

      if (action === "LOGIN_REQUIRED") {
        if (typeof window !== "undefined") {
          window.location.href =
            buildLoginRedirectUrl(
              form.mobile.trim(),
            );
        }

        return;
      }

      setErrors({
        api:
          action === "CONTACT_CONFLICT"
            ? "This mobile number or email is already used with another registration."
            : action === "BLOCKED"
              ? "This account is blocked. Please contact support."
              : responseData?.message ||
                "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const next = () => {
    if (loading) return;

    if (!validateStep()) return;

    if (step === 3) {
      submitRegistration();
      return;
    }

    const nextStep = step + 1;

    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(
        STEP_KEY,
        String(nextStep),
      );
    }

    setStep(nextStep);
  };

  const back = () => {
    if (step === 0) {
      onClose?.();
      return;
    }

    setErrors({});

    const prevStep = step - 1;

    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(
        STEP_KEY,
        String(prevStep),
      );
    }

    setStep(prevStep);
  };

  return (
    <div className="fixed inset-0 z-99 flex items-center justify-center bg-black/50 px-4">
      <div className="relative w-full max-w-3xl">

        {/* STEP 0 */}
        {step === 0 && (
          <StepShell
            title={t("step0.title")}
            highlight={t("step0.highlight")}
            suffix={
              <>
                {t("step0.suffix")}{" "}
                <span className="text-red-600">
                  *
                </span>
              </>
            }
            onBack={back}
            onNext={next}
            onRequestClose={() =>
              setConfirmClose(true)
            }
            showBack={false}
            showDisclaimer
            progress={progress}
          >
            <div className="mx-auto mt-6 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3">
              {profileForOptions.map(
                (option) => (
                  <OptionCard
                    key={option.value}
                    label={t(option.labelKey)}
                    selected={
                      form.profileFor ===
                      option.value
                    }
                    onClick={() => {
                      setShowOtherRelations(
                        false,
                      );

                      updateField(
                        "profileFor",
                        option.value,
                      );

                      const defaultGender =
                        getDefaultGenderForRelation(
                          option.value,
                        );

                      if (defaultGender) {
                        updateField(
                          "gender",
                          defaultGender,
                        );
                      }
                    }}
                  />
                ),
              )}
            </div>

            <div className="mx-auto mt-3 max-w-xl">
              <OptionCard
                label={t("step0.addOtherRelation")}
                selected={otherRelationOptions.includes(
                  form.profileFor,
                )}
                onClick={() =>
                  setShowOtherRelations(
                    (prev) => !prev,
                  )
                }
                centered
                muted
              />

              {showOtherRelations && (
                <div className="mt-3">
                  <SelectInput
                    label={t("step0.selectRelation")}
                    value={
                      otherRelationOptions.includes(
                        form.profileFor,
                      )
                        ? form.profileFor
                        : ""
                    }
                    onChange={(e) => {
                      updateField(
                        "profileFor",
                        e.target.value,
                      );

                      const defaultGender =
                        getDefaultGenderForRelation(
                          e.target.value,
                        );

                      if (defaultGender) {
                        updateField(
                          "gender",
                          defaultGender,
                        );
                      }
                    }}
                  >
                    <option value="">
                      {t("step0.selectRelationPlaceholder")}
                    </option>

                    {otherRelationOptions.map(
                      (item) => (
                        <option
                          key={item}
                          value={item}
                        >
                          {item}
                        </option>
                      ),
                    )}
                  </SelectInput>
                </div>
              )}
            </div>

            {errors.profileFor && (
              <p className="mt-2 text-center text-xs text-red-500">
                {errors.profileFor}
              </p>
            )}

            <h3 className="mt-6 text-center font-serif text-2xl font-bold text-[#dc003d]">
              {t("step0.gender")}{" "}
              <span className="text-red-600">
                *
              </span>
            </h3>

            <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-x-6 gap-y-3">
              {genderOptions.map(
                (item) => (
                  <OptionCard
                    key={item.value}
                    label={t(item.labelKey)}
                    selected={
                      form.gender ===
                      item.value
                    }
                    onClick={() =>
                      updateField(
                        "gender",
                        item.value,
                      )
                    }
                  />
                ),
              )}
            </div>

            {errors.gender && (
              <p className="mt-2 text-center text-xs text-red-500">
                {errors.gender}
              </p>
            )}
          </StepShell>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <StepShell
            title={t("step1.title")}
            highlight={t("step1.highlight")}
            onBack={back}
            onNext={next}
            onRequestClose={() =>
              setConfirmClose(true)
            }
            progress={progress}
          >
            <p className="mb-2 text-sm font-medium text-gray-700 md:text-base">
              {t("step1.nameOf")}{" "}
              {getLookingForFromGender(form.gender) === "Groom"
                ? t("step1.groom")
                : getLookingForFromGender(form.gender) === "Bride"
                  ? t("step1.bride")
                  : t("step1.brideGroom")}{" "}
              <span className="text-red-600">
                *
              </span>
            </p>

            <div className="flex flex-col gap-3">
              <TextInput
                value={form.firstName}
                error={errors.firstName}
                onChange={(e) =>
                  updateField(
                    "firstName",
                    e.target.value,
                  )
                }
                placeholder={t("step1.firstName")}
              />

              <TextInput
                value={form.lastName}
                error={errors.lastName}
                onChange={(e) =>
                  updateField(
                    "lastName",
                    e.target.value,
                  )
                }
                placeholder={t("step1.lastName")}
              />
            </div>

            <div className="mt-5">
              <p className="mb-2 text-sm font-medium text-gray-700 md:text-base">
                {t("step1.dateOfBirth")}{" "}
                <span className="text-red-600">
                  *
                </span>
              </p>

              <div className="grid grid-cols-3 gap-3">
                <select
                  value={dobParts.day}
                  onChange={(e) => {
                    setDobParts((prev) => ({
                      ...prev,
                      day: e.target.value,
                    }));

                    setErrors((prev) => ({
                      ...prev,
                      dob: "",
                    }));
                  }}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 text-base text-gray-800 outline-none transition focus:border-[#dc003d] focus:ring-2 focus:ring-[#dc003d]/15"
                >
                  <option
                    value=""
                    className="text-gray-400"
                  >
                    {t("step1.day")}
                  </option>

                  {Array.from(
                    { length: 31 },
                    (_, i) => i + 1,
                  ).map((d) => (
                    <option
                      key={d}
                      value={String(
                        d,
                      ).padStart(2, "0")}
                    >
                      {String(d).padStart(
                        2,
                        "0",
                      )}
                    </option>
                  ))}
                </select>

                <select
                  value={dobParts.month}
                  onChange={(e) => {
                    setDobParts((prev) => ({
                      ...prev,
                      month: e.target.value,
                    }));

                    setErrors((prev) => ({
                      ...prev,
                      dob: "",
                    }));
                  }}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 text-base text-gray-800 outline-none transition focus:border-[#dc003d] focus:ring-2 focus:ring-[#dc003d]/15"
                >
                  <option
                    value=""
                    className="text-gray-400"
                  >
                    {t("step1.month")}
                  </option>

                  {[
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "June",
                    "July",
                    "Aug",
                    "Sept",
                    "Oct",
                    "Nov",
                    "Dec",
                  ].map(
                    (label, i) => (
                      <option
                        key={label}
                        value={String(
                          i + 1,
                        ).padStart(
                          2,
                          "0",
                        )}
                      >
                        {label}
                      </option>
                    ),
                  )}
                </select>

                <select
                  value={dobParts.year}
                  onChange={(e) => {
                    setDobParts((prev) => ({
                      ...prev,
                      year: e.target.value,
                    }));

                    setErrors((prev) => ({
                      ...prev,
                      dob: "",
                    }));
                  }}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 text-base text-gray-800 outline-none transition focus:border-[#dc003d] focus:ring-2 focus:ring-[#dc003d]/15"
                >
                  <option
                    value=""
                    className="text-gray-400"
                  >
                    {t("step1.year")}
                  </option>

                  {Array.from(
                    {
                      length:
                        new Date().getFullYear() -
                        1900 +
                        1,
                    },
                    (_, i) =>
                      new Date().getFullYear() -
                      i,
                  ).map((y) => (
                    <option
                      key={y}
                      value={y}
                    >
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              {errors.dob && (
                <p className="mt-2 text-xs text-red-500">
                  {errors.dob}
                </p>
              )}
            </div>

            <div className="mt-4">
              <p className="mb-1 text-sm font-medium text-gray-700 md:text-base">
                {t("step1.currentAge")}
              </p>

              <div className="flex h-11 w-full items-center rounded-lg border border-gray-200 bg-gray-50 px-4 text-base text-gray-800">
                {(() => {
                  const {
                    day,
                    month,
                    year,
                  } = dobParts;

                  if (
                    !day ||
                    !month ||
                    !year ||
                    year.length < 4
                  ) {
                    return "-";
                  }

                  const liveDob = `${year}-${String(
                    month,
                  ).padStart(
                    2,
                    "0",
                  )}-${String(day).padStart(
                    2,
                    "0",
                  )}`;

                  const age =
                    getCurrentAge(
                      liveDob,
                    );

                  return age
                    ? `${age.years} years, ${age.months} months, ${age.days} days`
                    : "-";
                })()}
              </div>
            </div>
          </StepShell>
        )}

        {/* STEP 3 - CASTE */}
        {step === 3 && (
          <StepShell
            title={t("step2.title")}
            highlight={t("step2.highlight")}
            onBack={back}
            onNext={next}
            onRequestClose={() =>
              setConfirmClose(true)
            }
            progress={progress}
          >
            <SelectInput
              label={t("step2.religion")}
              required
              value={form.religion}
              error={errors.religion}
              onChange={(e) =>
                updateField(
                  "religion",
                  e.target.value,
                )
              }
            >
              <option value="">
                {t("step2.selectReligion")}
              </option>

              {religionOptions.map(
                (religion) => (
                  <option
                    key={religion}
                    value={religion}
                  >
                    {religion}
                  </option>
                ),
              )}
            </SelectInput>

            <p className="mb-2 mt-6 text-sm font-medium text-gray-700 md:text-base">
              {t("step2.selectCaste")}
              <span className="ml-1 text-red-600">*</span>
            </p>

            <div className="flex flex-col gap-4">
              {isCustomCaste ? (
                <TextInput
                  value={form.caste}
                  error={
                    errors.caste ||
                    errors.casteList
                  }
                  onChange={(e) =>
                    updateField(
                      "caste",
                      e.target.value,
                    )
                  }
                  placeholder={t("step2.enterCaste")}
                />
              ) : (
                <SearchableSelect
                  value={form.caste}
                  error={
                    errors.caste ||
                    errors.casteList
                  }
                  onChange={(e) => {
                    if (
                      e.target.value ===
                      "__other__"
                    ) {
                      setIsCustomCaste(
                        true,
                      );

                      updateField(
                        "caste",
                        "",
                      );

                      return;
                    }

                    updateField(
                      "caste",
                      e.target.value,
                    );
                  }}
                  placeholder={t("step2.caste")}
                  searchPlaceholder="Search caste..."
                  options={visibleCastes.map(
                    (item) => ({
                      value: item._id,
                      label: item.casteName,
                    }),
                  )}
                  // Saved ids show the placeholder until the list has them.
                  showUnknownValue={false}
                  // Always offered, even while searching.
                  pinnedOptions={[
                    {
                      value: "__other__",
                      label: t("step2.otherTypeYourOwn"),
                    },
                  ]}
                />
              )}

              {isCustomCaste && (
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomCaste(
                      false,
                    );

                    updateField(
                      "caste",
                      "",
                    );

                    setIsCustomSubCaste(
                      false,
                    );

                    updateField(
                      "subCaste",
                      "",
                    );
                  }}
                  className="self-start text-xs font-medium text-[#dc003d] underline"
                >
                  {t("common.chooseFromListInstead")}
                </button>
              )}

              {isCustomSubCaste ? (
                <TextInput
                  value={form.subCaste}
                  error={errors.subCaste}
                  onChange={(e) =>
                    updateField(
                      "subCaste",
                      e.target.value,
                    )
                  }
                  placeholder={t("step2.enterSubCaste")}
                />
              ) : (
                <SelectInput
                  value={form.subCaste}
                  error={errors.subCaste}
                  onChange={(e) => {
                    if (
                      e.target.value ===
                      "__other__"
                    ) {
                      setIsCustomSubCaste(
                        true,
                      );

                      updateField(
                        "subCaste",
                        "",
                      );

                      return;
                    }

                    updateField(
                      "subCaste",
                      e.target.value,
                    );
                  }}
                  disabled={
                    !form.caste &&
                    !isCustomCaste
                  }
                >
                  <option value="">
                    {form.caste ||
                    isCustomCaste
                      ? t("step2.subCaste")
                      : t("step2.selectCasteFirst")}
                  </option>

                  {selectedCaste?.subCastes?.map(
                    (item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    ),
                  )}

                  {(form.caste ||
                    isCustomCaste) && (
                    <option value="__other__">
                      {t("step2.otherTypeYourOwn")}
                    </option>
                  )}
                </SelectInput>
              )}

              {isCustomSubCaste && (
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomSubCaste(
                      false,
                    );

                    updateField(
                      "subCaste",
                      "",
                    );
                  }}
                  className="self-start text-xs font-medium text-[#dc003d] underline"
                >
                  {t("common.chooseFromListInstead")}
                </button>
              )}
            </div>

            <div className="mt-5">
              <TextInput
                label={t("step2.livingIn")}
                required
                value={form.livingIn}
                error={errors.livingIn}
                onChange={(e) =>
                  updateField(
                    "livingIn",
                    e.target.value,
                  )
                }
                placeholder={t("step2.cityPlaceholder")}
              />
            </div>

            <div className="mt-5">
              <SelectInput
                label={t("step2.motherTongue")}
                required
                value={form.motherTongue}
                error={
                  errors.motherTongue
                }
                onChange={(e) =>
                  updateField(
                    "motherTongue",
                    e.target.value,
                  )
                }
              >
                <option value="">
                  {t("step2.selectMotherTongue")}
                </option>

                {motherTongueOptions.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  ),
                )}
              </SelectInput>
            </div>
          </StepShell>
        )}

        {/* STEP 2 - CONTACT */}
        {step === 2 && (
          <StepShell
            title={t("step3.title")}
            highlight={t("step3.highlight")}
            showAgreement
            onBack={back}
            onNext={next}
            onRequestClose={() =>
              setConfirmClose(true)
            }
            loading={loading}
            nextText={t("common.submit")}
            progress={progress}
          >
            <div className="flex flex-col gap-6">

              {/* MOBILE */}
              <div>
                <div className="flex items-end gap-3">
                  <div className="flex-1">
                    <TextInput
                      label={t("step3.mobile")}
                      required
                      value={form.mobile}
                      error={errors.mobile}
                      hideError
                      disabled={
                        mobileVerified
                      }
                      onChange={(e) => {
                        updateField(
                          "mobile",
                          e.target.value,
                        );

                        setMobileOtpSent(
                          false,
                        );

                        setMobileVerified(
                          false,
                        );
                      }}
                      placeholder={t("step3.enterMobile")}
                    />
                  </div>

                  {!mobileVerified &&
                    mobileCooldown <= 0 && (
                      <button
                        type="button"
                        disabled={
                          mobileSending ||
                          !/^\d{10}$/.test(
                            form.mobile.trim(),
                          )
                        }
                        onClick={async () => {
                          try {
                            setMobileSending(
                              true,
                            );

                            setErrors(
                              (prev) => ({
                                ...prev,
                                mobile: "",
                              }),
                            );

                            const otpResponse =
                              await sendMobileOtp(
                                form.mobile.trim(),
                              );

                            // Temporary: while SMS is
                            // unavailable the server
                            // returns the code itself.
                            setBypassOtp(
                              otpResponse?.data
                                ?.bypassOtp || "",
                            );

                            setMobileOtpSent(
                              true,
                            );

                            setMobileCooldown(
                              120,
                            );
                          } catch (err) {
                            setErrors(
                              (prev) => ({
                                ...prev,
                                mobile:
                                  err
                                    ?.response
                                    ?.data
                                    ?.message ||
                                  "Unable to send OTP",
                              }),
                            );
                          } finally {
                            setMobileSending(
                              false,
                            );
                          }
                        }}
                        className="h-11 shrink-0 rounded-lg bg-[#dc003d] px-5 text-sm font-semibold text-white transition hover:bg-[#bd0034] disabled:opacity-50"
                      >
                        {mobileSending
                          ? "Sending..."
                          : mobileOtpSent
                            ? t("common.resend")
                            : t("common.getOtp")}
                      </button>
                    )}

                  {!mobileVerified &&
                    mobileCooldown > 0 && (
                      <span className="flex h-11 shrink-0 items-center rounded-lg bg-gray-100 px-5 text-sm font-semibold text-gray-500">
                        Resend in{" "}
                        {mobileCooldown}s
                      </span>
                    )}
                </div>

                {errors.mobile && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.mobile}
                  </p>
                )}

                {!mobileVerified && bypassOtp ? (
                  <div className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-center">
                    <p className="text-xs font-medium text-amber-800">
                      SMS service is temporarily unavailable. Please use this code:
                    </p>
                    <p className="mt-1 text-xl font-bold tracking-[0.3em] text-[#dc003d]">
                      {bypassOtp}
                    </p>
                  </div>
                ) : null}

                {!mobileVerified &&
                  mobileOtpSent && (
                    <div className="mt-2">
                      <div className="flex items-center gap-3">
                        <input
                          value={
                            mobileOtpValue
                          }
                          onChange={(e) =>
                            setMobileOtpValue(
                              e.target.value
                                .replace(
                                  /\D/g,
                                  "",
                                )
                                .slice(
                                  0,
                                  6,
                                ),
                            )
                          }
                          placeholder={t("common.enterOtp")}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          className="h-11 w-40 rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#dc003d]"
                        />

                        <button
                          type="button"
                          disabled={
                            mobileVerifying ||
                            mobileOtpValue.length !==
                              6
                          }
                          onClick={async () => {
                            try {
                              setMobileVerifying(
                                true,
                              );

                              const res =
                                await verifyMobileOtp(
                                  form.mobile.trim(),
                                  mobileOtpValue,
                                );

                              const data =
                                res?.data ||
                                {};

                              if (
                                data.hasExistingProgress
                              ) {
                                persistOnboardingHandoff(
                                  {
                                    onboardingToken:
                                      data.onboardingToken,
                                    userId:
                                      data.userId,
                                    onboardingStep:
                                      data.onboardingStep,
                                  },
                                );

                                // Already submitted: show the notice rather
                                // than the congratulations page.
                                if (
                                  data.onboardingStep ===
                                  "IN_REVIEW"
                                ) {
                                  setShowReviewNotice(
                                    true,
                                  );

                                  return;
                                }

                                window.location.href =
                                  buildOnboardingRedirectUrl(
                                    {
                                      onboardingStep:
                                        data.onboardingStep,
                                      onboardingToken:
                                        data.onboardingToken,
                                      userId:
                                        data.userId,
                                    },
                                  );

                                return;
                              }

                              setMobileVerified(
                                true,
                              );

                              updateField(
                                "userId",
                                data.userId,
                              );

                              setErrors(
                                (prev) => ({
                                  ...prev,
                                  mobile: "",
                                }),
                              );
                            } catch (err) {
                              setErrors(
                                (prev) => ({
                                  ...prev,
                                  mobile:
                                    err
                                      ?.response
                                      ?.data
                                      ?.message ||
                                    "Invalid OTP",
                                }),
                              );
                            } finally {
                              setMobileVerifying(
                                false,
                              );
                            }
                          }}
                          className="h-11 shrink-0 rounded-lg bg-[#dc003d] px-5 text-sm font-semibold text-white transition hover:bg-[#bd0034] disabled:opacity-50"
                        >
                          {mobileVerifying
                            ? "Verifying..."
                            : t("common.verify")}
                        </button>
                      </div>

                    </div>
                  )}

                {mobileVerified && (
                  <p className="mt-2 text-sm font-medium text-green-600">
                    {t("step3.mobileVerified")}
                  </p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <div className="flex items-end gap-3">
                  <div className="flex-1">
                    <TextInput
                      label={t("step3.email")}
                      value={form.email}
                      error={errors.email}
                      hideError
                      disabled={
                        !mobileVerified ||
                        emailVerified
                      }
                      onChange={(e) => {
                        const email =
                          e.target.value;

                        updateField(
                          "email",
                          email,
                        );

                        setEmailOtpSent(
                          false,
                        );

                        setEmailVerified(
                          false,
                        );

                        setEmailOtpValue(
                          "",
                        );

                        setEmailCooldown(
                          0,
                        );
                      }}
                      placeholder={t("step3.enterEmail")}
                    />
                  </div>

                  {mobileVerified &&
                    !emailVerified &&
                    emailCooldown <= 0 && (
                      <button
                        type="button"
                        disabled={
                          emailSending ||
                          !emailRegex.test(
                            form.email
                              .trim(),
                          )
                        }
                        onClick={async () => {
                          try {
                            setEmailSending(
                              true,
                            );

                            setErrors(
                              (prev) => ({
                                ...prev,
                                email: "",
                              }),
                            );

                            const email =
                              String(
                                form.email ||
                                  "",
                              )
                                .trim()
                                .toLowerCase();

                            await sendEmailOtp(
                              email,
                            );

                            setEmailOtpSent(
                              true,
                            );

                            setEmailCooldown(
                              120,
                            );
                          } catch (err) {
                            setErrors(
                              (prev) => ({
                                ...prev,
                                email:
                                  err
                                    ?.response
                                    ?.data
                                    ?.message ||
                                  "Unable to send OTP",
                              }),
                            );
                          } finally {
                            setEmailSending(
                              false,
                            );
                          }
                        }}
                        className="h-11 shrink-0 rounded-lg bg-[#dc003d] px-5 text-sm font-semibold text-white transition hover:bg-[#bd0034] disabled:opacity-50"
                      >
                        {emailSending
                          ? "Sending..."
                          : emailOtpSent
                            ? t("common.resend")
                            : t("common.getOtp")}
                      </button>
                    )}

                  {mobileVerified &&
                    !emailVerified &&
                    emailCooldown > 0 && (
                      <span className="flex h-11 shrink-0 items-center rounded-lg bg-gray-100 px-5 text-sm font-semibold text-gray-500">
                        Resend in{" "}
                        {emailCooldown}s
                      </span>
                    )}
                </div>

                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}

                {mobileVerified &&
                  !emailVerified &&
                  emailOtpSent && (
                    <div className="mt-2">
                      <div className="flex items-center gap-3">
                        <input
                          value={
                            emailOtpValue
                          }
                          onChange={(e) =>
                            setEmailOtpValue(
                              e.target.value
                                .replace(
                                  /\D/g,
                                  "",
                                )
                                .slice(
                                  0,
                                  6,
                                ),
                            )
                          }
                          placeholder={t("common.enterOtp")}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          className="h-11 w-40 rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#dc003d]"
                        />

                        <button
                          type="button"
                          disabled={
                            emailVerifying ||
                            emailOtpValue.length !==
                              6
                          }
                          onClick={async () => {
                            try {
                              setEmailVerifying(
                                true,
                              );

                              setErrors(
                                (prev) => ({
                                  ...prev,
                                  email: "",
                                }),
                              );

                              /*
                               * IMPORTANT:
                               * The server requires BOTH
                               * email and code.
                               */
                              const email =
                                String(
                                  form.email ||
                                    "",
                                )
                                  .trim()
                                  .toLowerCase();

                              const code =
                                String(
                                  emailOtpValue ||
                                    "",
                                ).trim();

                              if (!email) {
                                setErrors(
                                  (prev) => ({
                                    ...prev,
                                    email:
                                      "Email is required",
                                  }),
                                );

                                return;
                              }

                              if (
                                !emailRegex.test(
                                  email,
                                )
                              ) {
                                setErrors(
                                  (prev) => ({
                                    ...prev,
                                    email:
                                      "Please enter a valid email address",
                                  }),
                                );

                                return;
                              }

                              if (
                                !/^\d{6}$/.test(
                                  code,
                                )
                              ) {
                                setErrors(
                                  (prev) => ({
                                    ...prev,
                                    email:
                                      "Please enter a valid 6-digit OTP",
                                  }),
                                );

                                return;
                              }

                              /*
                               * FIX:
                               * Send email + OTP to backend.
                               */
                              const res =
                                await verifyEmailOtp(
                                  email,
                                  code,
                                );

                              const data =
                                res?.data ||
                                {};

                              if (
                                data.hasExistingProgress
                              ) {
                                persistOnboardingHandoff(
                                  {
                                    onboardingToken:
                                      data.onboardingToken,
                                    userId:
                                      data.userId ||
                                      form.userId,
                                    onboardingStep:
                                      data.onboardingStep,
                                  },
                                );

                                if (
                                  data.onboardingStep ===
                                  "IN_REVIEW"
                                ) {
                                  setShowReviewNotice(
                                    true,
                                  );

                                  return;
                                }

                                window.location.href =
                                  buildOnboardingRedirectUrl(
                                    {
                                      action:
                                        data.action,
                                      onboardingStep:
                                        data.onboardingStep,
                                      onboardingToken:
                                        data.onboardingToken,
                                      userId:
                                        data.userId ||
                                        form.userId,
                                    },
                                  );

                                return;
                              }

                              setEmailVerified(
                                true,
                              );

                              setErrors(
                                (prev) => ({
                                  ...prev,
                                  email: "",
                                }),
                              );
                            } catch (err) {
                              console.error(
                                "Email OTP verification failed:",
                                err
                                  ?.response
                                  ?.data ||
                                  err,
                              );

                              setErrors(
                                (prev) => ({
                                  ...prev,
                                  email:
                                    err
                                      ?.response
                                      ?.data
                                      ?.message ||
                                    err?.message ||
                                    "Invalid OTP",
                                }),
                              );
                            } finally {
                              setEmailVerifying(
                                false,
                              );
                            }
                          }}
                          className="h-11 shrink-0 rounded-lg bg-[#dc003d] px-5 text-sm font-semibold text-white transition hover:bg-[#bd0034] disabled:opacity-50"
                        >
                          {emailVerifying
                            ? "Verifying..."
                            : t("common.verify")}
                        </button>
                      </div>

                    </div>
                  )}

                {emailVerified && (
                  <p className="mt-2 text-sm font-medium text-green-600">
                    {t("step3.emailVerified")}
                  </p>
                )}
              </div>
            </div>

            {errors.api && (
              <p className="mt-5 text-center text-sm font-medium text-red-500">
                {errors.api}
              </p>
            )}
          </StepShell>
        )}

        {/* CONFIRM CLOSE */}
        {showReviewNotice && (
          <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/60 px-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
              <h3 className="text-lg font-semibold text-black">
                {t("review.title")}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {t("review.body")}
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {t("review.thanks")}
              </p>

              <button
                type="button"
                onClick={() => {
                  setShowReviewNotice(false);
                  onClose?.();
                }}
                className="mt-6 h-11 w-full rounded-lg bg-[#dc003d] text-sm font-semibold text-white transition hover:bg-[#b80334]"
              >
                {t("review.ok")}
              </button>
            </div>
          </div>
        )}

        {confirmClose && (
          <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/60 px-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
              <h3 className="text-lg font-semibold text-black">
                {t("common.closeTitle")}
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Your progress will be lost if you
                close this form now.
              </p>

              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setConfirmClose(false)
                  }
                  className="h-11 flex-1 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  {t("common.closeNo")}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (
                      typeof window !==
                      "undefined"
                    ) {
                      window.sessionStorage.removeItem(
                        DRAFT_KEY,
                      );

                      window.sessionStorage.removeItem(
                        STEP_KEY,
                      );

                      window.sessionStorage.removeItem(
                        "onboardingModalVerification",
                      );
                    }

                    setConfirmClose(false);

                    onClose?.();
                  }}
                  className="h-11 flex-1 rounded-lg bg-[#dc003d] text-sm font-semibold text-white transition hover:bg-[#bd0034]"
                >
                  {t("common.closeYes")}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingModal;
