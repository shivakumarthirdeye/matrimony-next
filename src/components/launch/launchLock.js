import { isBeforeLaunch } from "@/lib/launch";

// Shown by <LaunchLockDialog />, which is mounted once for the whole site.
export const LAUNCH_LOCK_EVENT = "sk:launch-locked";

// Call before opening login or registration ("login" | "register").
// Before launch it shows the "opens at launch" popup and returns true, so
// the caller stops; after launch it returns false and nothing changes.
export const blockBeforeLaunch = (kind) => {
  if (typeof window === "undefined" || !isBeforeLaunch()) return false;
  window.dispatchEvent(new CustomEvent(LAUNCH_LOCK_EVENT, { detail: { kind } }));
  return true;
};

// onClick for a link to the login page: stays on this page while locked.
// `alsoRun` (e.g. closing the mobile menu) runs either way.
export const guardLaunchLink = (kind, alsoRun) => (event) => {
  if (blockBeforeLaunch(kind)) event.preventDefault();
  alsoRun?.(event);
};
