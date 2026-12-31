// Single source of truth for the backend origin used by the Next.js site.
//
// Production builds always talk to the live API, so no deployment environment
// variable is required. Local development falls back to the local server.
// NEXT_PUBLIC_API_URL, if set, still overrides both (useful for testing).
const PRODUCTION_API_ORIGIN = "https://api.shubhakalyana.com";
const DEVELOPMENT_API_ORIGIN = "http://localhost:5000";

const fallbackOrigin =
  process.env.NODE_ENV === "production"
    ? PRODUCTION_API_ORIGIN
    : DEVELOPMENT_API_ORIGIN;

// Origin only, no trailing slash and no /api/v1 (callers add their own paths).
export const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL || fallbackOrigin).replace(/\/+$/, "");
