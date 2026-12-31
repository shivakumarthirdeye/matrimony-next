"use client";

import { useSyncExternalStore } from "react";
import { LAUNCH_AT, isBeforeLaunch } from "@/lib/launch";

// Re-checks once a second (and when the tab comes back), so a locked
// screen opens by itself the moment the countdown ends -- no reload.
const subscribe = (onChange) => {
  if (!LAUNCH_AT) return () => {};
  const id = window.setInterval(onChange, 1000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(id);
    document.removeEventListener("visibilitychange", onChange);
  };
};
const read = () => isBeforeLaunch();
// The server can't know the visitor's clock: null means "not known yet".
const readOnServer = () => (LAUNCH_AT ? null : false);

// true = countdown still running, false = live, null = still loading.
export default function useBeforeLaunch() {
  return useSyncExternalStore(subscribe, read, readOnServer);
}

// The launch moment written out for people, in Indian time.
export const formatLaunchDate = (locale) => {
  if (!LAUNCH_AT) return "";
  const options = { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" };
  try {
    return new Intl.DateTimeFormat([`${locale}-IN`, "en-IN"], options).format(LAUNCH_AT);
  } catch {
    return new Intl.DateTimeFormat("en-IN", options).format(LAUNCH_AT);
  }
};
