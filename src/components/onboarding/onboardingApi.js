// src/components/onboarding/onboardingApi.js

import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

if (typeof window !== "undefined" && !API_BASE) {
  // eslint-disable-next-line no-console
  console.warn(
    "[onboardingApi] NEXT_PUBLIC_API_URL is not set. " +
      "Requests will be sent to a relative path and will likely fail " +
      "with a network/CORS error (which logs as an empty object)."
  );
}

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
});

// =====================================================
// ADD ONBOARDING TOKEN TO REQUESTS
// =====================================================

api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = window.sessionStorage.getItem(
        "contactOnboardingToken"
      );

      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// =====================================================
// ERROR NORMALIZATION
//
// Axios errors sometimes log as "{}" in the browser/Next
// console because the useful fields (message, code) live
// on the Error instance but the default serializer used by
// console.error in some environments drops them. This
// helper always pulls out something readable and logs it
// as plain strings/values (never just the raw error), then
// returns a normalized Error you can inspect with
// `.response`, `.status`, `.code`, `.isNetworkError`.
// =====================================================

const describeAndNormalizeError = (label, error) => {
  const status = error?.response?.status;
  const serverData = error?.response?.data;
  const serverMessage = serverData?.message;
  const code = error?.code; // e.g. "ERR_NETWORK", "ECONNABORTED"
  const rawMessage = error?.message;
  const isNetworkError = !error?.response && !!error?.request;

  // IMPORTANT: log a single plain STRING, not an object. Next.js's
  // in-browser dev error overlay collapses object arguments passed to
  // console.error down to a generic "{}" placeholder in its stack-frame
  // preview — the data isn't actually empty, the overlay just doesn't
  // render it. A string always displays in full, in both the overlay
  // and the real browser DevTools console.
  const statusText = status !== undefined ? String(status) : "(no response)";
  const codeText = code || "(no code)";
  const messageText = serverMessage || rawMessage || "(no message)";
  let serverDataText = "(none)";

  if (serverData !== undefined) {
    try {
      serverDataText = JSON.stringify(serverData);
    } catch {
      serverDataText = String(serverData);
    }
  }

  // eslint-disable-next-line no-console
  console.error(
    `${label} | status=${statusText} | code=${codeText} | ` +
      `message=${messageText} | isNetworkError=${isNetworkError} | ` +
      `serverData=${serverDataText}`
  );

  if (isNetworkError) {
    // eslint-disable-next-line no-console
    console.error(
      `${label}: no response was received. This is almost always ` +
        "either (1) NEXT_PUBLIC_API_URL pointing at the wrong host/port, " +
        "(2) the API server being down, or (3) a CORS rejection " +
        "(open the Network tab, find this request, and check for a " +
        "failed/red entry or a failed OPTIONS preflight — CORS failures " +
        "never show details in JS, only in the Network tab)."
    );
  }

  const normalized = new Error(
    serverMessage || rawMessage || "Something went wrong. Please try again."
  );

  normalized.response = error?.response;
  normalized.status = status;
  normalized.code = code;
  normalized.isNetworkError = isNetworkError;

  return normalized;
};

// =====================================================
// SEND MOBILE OTP
// POST /api/v1/onboarding/contact/mobile/send-otp
//
// Server expects:
// {
//   mobile: "..."
// }
// =====================================================

export const sendMobileOtp = async (mobile) => {
  const cleanMobile = String(mobile || "").trim();

  if (!cleanMobile) {
    throw new Error("Mobile number is required");
  }

  try {
    const { data } = await api.post(
      "/api/v1/onboarding/contact/mobile/send-otp",
      {
        mobile: cleanMobile,
      }
    );

    return data;
  } catch (error) {
    throw describeAndNormalizeError("sendMobileOtp error", error);
  }
};

// =====================================================
// VERIFY MOBILE OTP
// POST /api/v1/onboarding/contact/mobile/verify-otp
//
// Your SERVER VALIDATION expects:
// otp
//
// Your SERVER CONTROLLER currently reads:
// code
//
// Therefore we send BOTH.
// =====================================================

export const verifyMobileOtp = async (mobile, otp) => {
  const cleanMobile = String(mobile || "").trim();
  const cleanOtp = String(otp || "").trim();

  if (!cleanMobile) {
    throw new Error("Mobile number is required");
  }

  if (!cleanOtp) {
    throw new Error("OTP is required");
  }

  if (!/^\d{4,8}$/.test(cleanOtp)) {
    throw new Error("Invalid OTP");
  }

  try {
    const { data } = await api.post(
      "/api/v1/onboarding/contact/mobile/verify-otp",
      {
        mobile: cleanMobile,

        // Validation expects this
        otp: cleanOtp,

        // Controller currently reads this
        code: cleanOtp,
      }
    );

    // =================================================
    // SAVE ONBOARDING TOKEN
    // =================================================

    const onboardingToken =
      data?.data?.onboardingToken ||
      data?.onboardingToken;

    if (
      onboardingToken &&
      typeof window !== "undefined"
    ) {
      window.sessionStorage.setItem(
        "contactOnboardingToken",
        onboardingToken
      );
    }

    return data;
  } catch (error) {
    throw describeAndNormalizeError("verifyMobileOtp error", error);
  }
};

// =====================================================
// SEND EMAIL OTP
// POST /api/v1/onboarding/contact/email/send-otp
//
// SERVER EXPECTS:
// {
//   email: "..."
// }
//
// IMPORTANT:
// This endpoint uses onboardingAuth on the server,
// therefore the contactOnboardingToken must exist.
// =====================================================

export const sendEmailOtp = async (email) => {
  const cleanEmail = String(email || "")
    .trim()
    .toLowerCase();

  if (!cleanEmail) {
    throw new Error("Email is required");
  }

  // Basic frontend validation
  const emailPattern =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (!emailPattern.test(cleanEmail)) {
    throw new Error("Enter a valid email address");
  }

  try {
    const { data } = await api.post(
      "/api/v1/onboarding/contact/email/send-otp",
      {
        email: cleanEmail,
      }
    );

    return data;
  } catch (error) {
    throw describeAndNormalizeError("sendEmailOtp error", error);
  }
};

// =====================================================
// VERIFY EMAIL OTP
// POST /api/v1/onboarding/contact/email/verify-otp
//
// Same verification flow as mobile.
//
// Send BOTH:
// otp -> server validation
// code -> server controller
//
// Save onboardingToken after successful verification.
// =====================================================

export const verifyEmailOtp = async (email, code) => {
  const cleanEmail = String(email || "")
    .trim()
    .toLowerCase();

  const cleanCode = String(code || "").trim();

  if (!cleanEmail) {
    throw new Error("Email is required");
  }

  if (!cleanCode) {
    throw new Error("OTP is required");
  }

  if (!/^\d{4,8}$/.test(cleanCode)) {
    throw new Error("Invalid OTP");
  }

  try {
    const { data } = await api.post(
      "/api/v1/onboarding/contact/email/verify-otp",
      {
        email: cleanEmail,

        // Validation expects this
        otp: cleanCode,

        // Controller currently reads this
        code: cleanCode,
      }
    );

    // =================================================
    // SAVE ONBOARDING TOKEN
    // =================================================

    const onboardingToken =
      data?.data?.onboardingToken ||
      data?.onboardingToken;

    if (
      onboardingToken &&
      typeof window !== "undefined"
    ) {
      window.sessionStorage.setItem(
        "contactOnboardingToken",
        onboardingToken
      );
    }

    return data;
  } catch (error) {
    throw describeAndNormalizeError("verifyEmailOtp error", error);
  }
};

// =====================================================
// REGISTER ONBOARDING USER
// POST /api/v1/onboarding/register
//
// Uses onboardingAuth.
// Token is automatically attached by interceptor.
// =====================================================

export const registerOnboardingUser = async (payload) => {
  try {
    const { data } = await api.post(
      "/api/v1/onboarding/register",
      payload
    );

    return data;
  } catch (error) {
    throw describeAndNormalizeError("registerOnboardingUser error", error);
  }
};

// =====================================================
// GET CASTE OPTIONS
// =====================================================

export const getCaste = async () => {
  try {
    const { data } = await api.get(
      "/api/v1/caste/options"
    );

    return data;
  } catch (error) {
    throw describeAndNormalizeError("getCaste error", error);
  }
};

// =====================================================
// GET RELIGIONS
// =====================================================

export const getReligions = async () => {
  try {
    const { data } = await api.get(
      "/api/v1/caste/religions"
    );

    return data;
  } catch (error) {
    throw describeAndNormalizeError("getReligions error", error);
  }
};

// =====================================================
// RESUME ONBOARDING USER
// =====================================================

export const resumeOnboardingUser = async (payload) => {
  try {
    const { data } = await api.post(
      "/api/v1/user/onboarding/resume",
      payload
    );

    return data;
  } catch (error) {
    throw describeAndNormalizeError("resumeOnboardingUser error", error);
  }
};

export default api;