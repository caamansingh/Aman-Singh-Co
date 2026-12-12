// Shared helpers for the income-tax calculators. Section numbers: see sections.ts.

import type { Regime, TaxYear } from "./tax";

/** Finite, non-negative number (guards NaN and negative inputs). */
export const pos = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

/** Safe division: returns 0 when the divisor is 0 or the result is not finite. */
export const div = (a: number, b: number) => {
  const r = b === 0 ? 0 : a / b;
  return Number.isFinite(r) ? r : 0;
};

/** First calendar year of a tax / financial year, e.g. "2025-26" -> 2025. */
export const fyStart = (year: TaxYear) => Number(year.slice(0, 4));

export const REGIME_OPTIONS: { value: Regime; label: string }[] = [
  { value: "new", label: "New regime (default)" },
  { value: "old", label: "Old regime" },
];

export const YES_NO: { value: "yes" | "no"; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export type HraResult = {
  salary: number;
  actual: number;
  rentLess10: number;
  cityLimit: number;
  exempt: number;
  taxable: number;
};

/** HRA city groups. The four in "new4" moved from 40% to 50% from tax year 2026-27. */
export type HraCity = "metro" | "new4" | "other";

export const HRA_CITIES: { value: HraCity; label: string }[] = [
  { value: "metro", label: "Delhi, Mumbai, Kolkata or Chennai" },
  { value: "new4", label: "Bengaluru, Hyderabad, Pune or Ahmedabad" },
  { value: "other", label: "Any other city" },
];

export const hraAtHalfSalary = (city: HraCity, year: TaxYear) => city === "metro" || (city === "new4" && fyStart(year) >= 2026);

/** HRA exemption (Schedule III, Rule 279; earlier s.10(13A) and Rule 2A), on annual figures. */
export function hraExemption(basic: number, da: number, hraReceived: number, rentPaid: number, metro: boolean): HraResult {
  const salary = pos(basic) + pos(da);
  const actual = pos(hraReceived);
  const rentLess10 = Math.max(0, pos(rentPaid) - 0.1 * salary);
  const cityLimit = salary * (metro ? 0.5 : 0.4);
  const exempt = pos(rentPaid) > 0 ? Math.min(actual, rentLess10, cityLimit) : 0;
  return { salary, actual, rentLess10, cityLimit, exempt, taxable: Math.max(0, actual - exempt) };
}

/** Round down to the nearest multiple of 100 (rule 119A). */
export const floor100 = (n: number) => Math.floor(pos(n) / 100) * 100;

/** Parse "YYYY-MM-DD" without timezone drift. */
export function parseDate(s: string): { y: number; m: number; d: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (!y || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return { y, m: mo, d };
}

/**
 * Months (each part of a month counted as a full month) from `start` to `end`,
 * both inclusive. Returns 0 when end is before start.
 */
export function monthsInclusive(start: { y: number; m: number; d: number }, end: { y: number; m: number; d: number }) {
  const s = start.y * 10000 + start.m * 100 + start.d;
  const e = end.y * 10000 + end.m * 100 + end.d;
  if (e < s) return 0;
  return (end.y - start.y) * 12 + (end.m - start.m) + (end.d >= start.d ? 1 : 0);
}

/** The day after a given date. */
export function nextDay(d: { y: number; m: number; d: number }) {
  const t = new Date(Date.UTC(d.y, d.m - 1, d.d + 1));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

export const fmtDate = (d: { y: number; m: number; d: number }) =>
  new Date(Date.UTC(d.y, d.m - 1, d.d)).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
