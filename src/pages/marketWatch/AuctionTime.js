/**
 * Normalizes a time string to "HH:MM:SS" (24-hour), handling both
 * "15:30:00" / "09:00" and "3:30 PM" style inputs.
 */
function normalizeTime(timePart, fallback) {
  if (!timePart) return fallback;

  const ampmMatch = String(timePart).match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (ampmMatch) {
    let [, h, m, ap] = ampmMatch;
    h = parseInt(h, 10);
    if (/pm/i.test(ap) && h !== 12) h += 12;
    if (/am/i.test(ap) && h === 12) h = 0;
    return `${String(h).padStart(2, "0")}:${m}:00`;
  }
  if (/^\d{1,2}:\d{2}$/.test(timePart)) return `${timePart}:00`;
  return timePart; // assume it's already "HH:MM:SS"
}

/**
 * Resolves a single timestamp (ms) for either the "start" or "end" of an
 * auction. Tries a combined ISO field first (e.g. startDateTime), then
 * falls back to combining separate date + time fields, then to today's
 * date if no explicit date field exists.
 *
 * Returns null if it genuinely can't be parsed.
 */
export function getAuctionTimestamp(auction, which) {
  const isoField = auction[`${which}DateTime`];
  if (isoField) {
    const t = new Date(isoField).getTime();
    if (!Number.isNaN(t)) return t;
  }

  const datePart = auction[`${which}Date`] || new Date().toISOString().slice(0, 10);
  const defaultTime = which === "start" ? "00:00:00" : "23:59:59";
  const timePart = normalizeTime(auction[`${which}Time`], defaultTime);

  const composed = new Date(`${datePart}T${timePart}`);
  const t = composed.getTime();
  return Number.isNaN(t) ? null : t;
}

/**
 * Classifies an auction relative to now:
 *  - "future" if it hasn't started yet
 *  - "live"   if now falls between start and end
 *  - "past"   if it has already ended
 *
 * If start/end can't be parsed, defaults to "live" rather than hiding
 * the auction entirely.
 */
export function getAuctionStatus(auction, now = Date.now()) {
  const start = getAuctionTimestamp(auction, "start");
  const end = getAuctionTimestamp(auction, "end");

  if (start === null || end === null) return "live";
  if (now < start) return "future";
  if (now > end) return "past";
  return "live";
}