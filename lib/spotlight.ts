export type StateSpotlight = {
  state?: string;
  score?: number;
  bullets?: string[];
  keyPointsHtml?: string;
};

export type InstitutionSpotlight = {
  institution?: string;
  summary?: string;
  bullets?: string[];
  keyPointsHtml?: string;
};

export type StreetPulseSpotlight = {
  title?: string;
  summary?: string;
  keyPointsHtml?: string;
};

const PLACEHOLDER_STATE_NAMES = new Set(["no statespotlight this round"]);
const PLACEHOLDER_KEY_POINTS = new Set(["no report on statespotlight"]);

function safeString(v: unknown): string {
  return typeof v === "string" && v.length > 0 ? v : "";
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").trim();
}

function hasMeaningfulStateName(state: unknown): boolean {
  const s = safeString(state).trim();
  if (!s) return false;
  return !PLACEHOLDER_STATE_NAMES.has(s.toLowerCase());
}

function hasMeaningfulKeyPointsHtml(html: unknown): boolean {
  if (typeof html !== "string") return false;
  const text = stripHtml(html);
  if (!text) return false;
  return !PLACEHOLDER_KEY_POINTS.has(text.toLowerCase());
}

function hasMeaningfulBullets(bullets: unknown): boolean {
  if (!Array.isArray(bullets)) return false;
  return bullets.some((b) => typeof b === "string" && b.trim().length > 0);
}

/**
 * Normalize key points for public display: use keyPointsHtml if present,
 * otherwise build from legacy bullets array.
 */
export function getKeyPointsHtml(spot: {
  keyPointsHtml?: string;
  bullets?: string[] | unknown;
}): string {
  if (typeof spot.keyPointsHtml === "string" && spot.keyPointsHtml.trim()) {
    return spot.keyPointsHtml;
  }
  if (!Array.isArray(spot.bullets)) return "";
  const items = spot.bullets.filter((b): b is string => typeof b === "string" && b.trim().length > 0);
  if (items.length === 0) return "";
  return "<ul>" + items.map((b) => "<li>" + escapeHtml(b) + "</li>").join("") + "</ul>";
}

export function hasStateSpotlight(raw: unknown): raw is StateSpotlight {
  if (!raw || typeof raw !== "object") return false;
  const s = raw as StateSpotlight;
  return Boolean(
    hasMeaningfulStateName(s.state) ||
      hasMeaningfulKeyPointsHtml(s.keyPointsHtml) ||
      hasMeaningfulBullets(s.bullets)
  );
}

export function hasInstitutionSpotlight(raw: unknown): raw is InstitutionSpotlight {
  if (!raw || typeof raw !== "object") return false;
  const i = raw as InstitutionSpotlight;
  return Boolean(
    safeString(i.institution) ||
      safeString(i.summary) ||
      hasMeaningfulKeyPointsHtml(i.keyPointsHtml) ||
      hasMeaningfulBullets(i.bullets)
  );
}

export function hasStreetPulseSpotlight(raw: unknown): raw is StreetPulseSpotlight {
  if (!raw || typeof raw !== "object") return false;
  const s = raw as StreetPulseSpotlight;
  return Boolean(
    safeString(s.title) ||
      safeString(s.summary) ||
      hasMeaningfulKeyPointsHtml(s.keyPointsHtml)
  );
}

export function hasAnySpotlight(
  stateRaw: unknown,
  institutionRaw: unknown,
  streetPulseRaw: unknown
): boolean {
  return (
    hasStateSpotlight(stateRaw) ||
    hasInstitutionSpotlight(institutionRaw) ||
    hasStreetPulseSpotlight(streetPulseRaw)
  );
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
