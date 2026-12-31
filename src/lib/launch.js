// Launch countdown on the landing page.
//
// Set NEXT_PUBLIC_LAUNCH_AT to the launch date/time and the landing page shows
// the "We're Coming Soon!" countdown instead of the banner + form. When the
// time is reached the normal banner + form come back by themselves (no deploy
// needed). Leave it unset (as on the live site today) and nothing changes.
//
//   NEXT_PUBLIC_LAUNCH_AT=2026-11-12T10:00:00+05:30
//
// A time written without a timezone is taken as Indian time, so it means the
// same moment for every visitor wherever they are.
const IST_OFFSET = "+05:30";
const HAS_TIMEZONE = /(Z|[+-]\d{2}:?\d{2})$/i;

export const parseLaunchAt = (value) => {
  const text = String(value || "").trim();
  if (!text) return null;
  const withZone = HAS_TIMEZONE.test(text)
    ? text
    : `${text.includes("T") ? text : `${text}T00:00:00`}${IST_OFFSET}`;
  const time = Date.parse(withZone);
  return Number.isFinite(time) ? time : null;
};

// Launch moment in milliseconds, or null when no countdown is set (or the
// value can't be read -- then the normal page shows, never a broken timer).
export const LAUNCH_AT = parseLaunchAt(process.env.NEXT_PUBLIC_LAUNCH_AT);

// True while the countdown is still running. Login and registration stay
// closed until then and open by themselves at the launch moment.
export const isBeforeLaunch = (now = Date.now()) =>
  LAUNCH_AT !== null && now < LAUNCH_AT;
