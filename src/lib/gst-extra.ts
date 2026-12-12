// Shared helpers for the GST calculators.
// Verify rates and limits against current CBIC notifications before relying on results.

/** GST rates offered in rate pickers. Standard rates rationalised to 5% / 18% / 40% from 22 Sep 2025. */
export const GST_RATES = [
  { value: "3", label: "3% - gold, silver and jewellery" },
  { value: "1.5", label: "1.5% - cut and polished diamonds / job work on diamonds" },
  { value: "0.25", label: "0.25% - rough diamonds" },
  { value: "5", label: "5%" },
  { value: "18", label: "18%" },
  { value: "40", label: "40% - sin / luxury goods (from 22 Sep 2025)" },
  { value: "12", label: "12% - supplies before 22 Sep 2025" },
  { value: "28", label: "28% - supplies before 22 Sep 2025" },
];

/** Finite, non-negative number (NaN / negatives become 0). */
export const safe = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

/** Parse a yyyy-mm-dd string as a UTC day number; NaN if invalid. */
function dayNumber(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return NaN;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86400000;
}

/** Days from `from` to `to` (e.g. due date to payment date). 0 if invalid or not after. */
export function daysLate(from: string, to: string) {
  const d = dayNumber(to) - dayNumber(from);
  return Number.isFinite(d) && d > 0 ? Math.round(d) : 0;
}

/** Format yyyy-mm-dd as "20 Oct 2026"; returns the input if invalid. */
export function fmtDate(iso: string) {
  const n = dayNumber(iso);
  if (!Number.isFinite(n)) return iso || "-";
  return new Date(n * 86400000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Split tax into CGST/SGST (intra-state) or IGST (inter-state). */
export function splitTax(tax: number, interState: boolean) {
  return interState ? { cgst: 0, sgst: 0, igst: tax } : { cgst: tax / 2, sgst: tax / 2, igst: 0 };
}

/**
 * Composition levy for a year. The option lapses from the day aggregate turnover
 * crosses the limit (s.10(3)), so later supplies bear the regular rate.
 */
export function compositionTax(turnover: number, limit: number, compRate: number, regularRate: number) {
  const base = safe(turnover);
  const within = Math.min(base, limit);
  const excess = base - within;
  return { within, excess, tax: (within * compRate) / 100 + (excess * regularRate) / 100, lapses: excess > 0 };
}
