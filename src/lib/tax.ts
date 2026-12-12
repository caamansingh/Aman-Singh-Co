// Year-versioned income-tax rules for individuals (resident, below 60).
// Verify against the Finance Act before relying on results.

export type TaxYear = "2026-27" | "2025-26" | "2024-25";

export const TAX_YEARS: { value: TaxYear; label: string }[] = [
  { value: "2026-27", label: "Tax Year 2026-27" },
  { value: "2025-26", label: "FY 2025-26 · AY 2026-27" },
  { value: "2024-25", label: "FY 2024-25 · AY 2025-26" },
];

/** Default year shown in calculators. */
export const TAX_YEAR: TaxYear = "2026-27";

/** Date the rules below were last reviewed. */
export const RULES_VERIFIED = "07 Dec 2026";

export type Slab = { upTo: number; rate: number };
export type Regime = "new" | "old";

type RegimeRules = {
  standardDeduction: number;
  rebateLimit: number;
  maxRebate: number;
  slabs: Slab[];
};

const OLD: RegimeRules = {
  standardDeduction: 50000,
  rebateLimit: 500000,
  maxRebate: 12500,
  slabs: [
    { upTo: 250000, rate: 0 },
    { upTo: 500000, rate: 0.05 },
    { upTo: 1000000, rate: 0.2 },
    { upTo: Infinity, rate: 0.3 },
  ],
};

const NEW_2025: RegimeRules = {
  standardDeduction: 75000,
  rebateLimit: 1200000,
  maxRebate: 60000,
  slabs: [
    { upTo: 400000, rate: 0 },
    { upTo: 800000, rate: 0.05 },
    { upTo: 1200000, rate: 0.1 },
    { upTo: 1600000, rate: 0.15 },
    { upTo: 2000000, rate: 0.2 },
    { upTo: 2400000, rate: 0.25 },
    { upTo: Infinity, rate: 0.3 },
  ],
};

const NEW_2024: RegimeRules = {
  standardDeduction: 75000,
  rebateLimit: 700000,
  maxRebate: 25000,
  slabs: [
    { upTo: 300000, rate: 0 },
    { upTo: 700000, rate: 0.05 },
    { upTo: 1000000, rate: 0.1 },
    { upTo: 1200000, rate: 0.15 },
    { upTo: 1500000, rate: 0.2 },
    { upTo: Infinity, rate: 0.3 },
  ],
};

export const RULES: Record<TaxYear, Record<Regime, RegimeRules>> = {
  "2026-27": { new: NEW_2025, old: OLD },
  "2025-26": { new: NEW_2025, old: OLD },
  "2024-25": { new: NEW_2024, old: OLD },
};

/** Kept for existing callers: rules for the default year. */
export const REGIME_RULES = RULES[TAX_YEAR];

export function slabTax(income: number, slabs: Slab[]) {
  let tax = 0;
  let lower = 0;
  for (const s of slabs) {
    if (income <= lower) break;
    tax += (Math.min(income, s.upTo) - lower) * s.rate;
    lower = s.upTo;
  }
  return tax;
}

/** Slab-by-slab breakdown, for showing workings. */
export function slabBreakdown(income: number, slabs: Slab[]) {
  const rows: { from: number; to: number; rate: number; tax: number }[] = [];
  let lower = 0;
  for (const s of slabs) {
    if (income <= lower) break;
    const top = Math.min(income, s.upTo);
    rows.push({ from: lower, to: top, rate: s.rate, tax: (top - lower) * s.rate });
    lower = s.upTo;
  }
  return rows;
}

export function surchargeRate(income: number, regime: Regime) {
  if (income > 50000000) return regime === "new" ? 0.25 : 0.37;
  if (income > 20000000) return 0.25;
  if (income > 10000000) return 0.15;
  if (income > 5000000) return 0.1;
  return 0;
}

export type TaxResult = {
  gross: number;
  standardDeduction: number;
  deductions: number;
  taxable: number;
  slabTax: number;
  rebate: number;
  surcharge: number;
  cess: number;
  total: number;
};

export type TaxOptions = {
  year?: TaxYear;
  /** Chapter VI-A, HRA etc. Applied in the old regime only (80CCD(2) aside). */
  deductions?: number;
  /** Apply the salary standard deduction. Default true. */
  salaried?: boolean;
  /** Special-rate tax (e.g. capital gains) added before rebate, surcharge and cess. */
  specialTax?: number;
};

/**
 * Tax on normal income under a regime. `gross` is income before the standard
 * deduction; pass `salaried: false` for non-salary income.
 */
export function computeTax(gross: number, regime: Regime, deductionsOrOpts: number | TaxOptions = 0, salariedArg = true): TaxResult {
  const opts: TaxOptions =
    typeof deductionsOrOpts === "number" ? { deductions: deductionsOrOpts, salaried: salariedArg } : deductionsOrOpts;
  const year = opts.year ?? TAX_YEAR;
  const salaried = opts.salaried ?? true;
  const r = RULES[year][regime];
  const std = salaried ? Math.min(r.standardDeduction, gross) : 0;
  const ded = regime === "old" ? Math.max(0, opts.deductions ?? 0) : 0;
  const taxable = Math.max(0, gross - std - ded);
  const base = slabTax(taxable, r.slabs) + (opts.specialTax ?? 0);

  let rebate = 0;
  if (taxable <= r.rebateLimit) {
    rebate = Math.min(base, r.maxRebate);
  } else if (regime === "new") {
    // Marginal relief: tax cannot exceed the income above the rebate limit.
    const excess = taxable - r.rebateLimit;
    if (base > excess) rebate = base - excess;
  }
  const afterRebate = base - rebate;
  // Marginal relief: tax plus surcharge cannot exceed that at the surcharge threshold,
  // plus the income above the threshold.
  let surcharge = afterRebate * surchargeRate(taxable, regime);
  const threshold = [50000000, 20000000, 10000000, 5000000].find((t) => taxable > t);
  if (threshold && surcharge > 0) {
    const atThreshold = (slabTax(threshold, r.slabs) + (opts.specialTax ?? 0)) * (1 + surchargeRate(threshold, regime));
    surcharge = Math.min(surcharge, Math.max(0, atThreshold + (taxable - threshold) - afterRebate));
  }
  const cess = (afterRebate + surcharge) * 0.04;
  const total = Math.round(afterRebate + surcharge + cess);
  return { gross, standardDeduction: std, deductions: ded, taxable, slabTax: base, rebate, surcharge, cess, total };
}

export const inr = (n: number, digits = 0) =>
  (n < 0 ? "−₹" : "₹") +
  Math.abs(Number.isFinite(n) ? n : 0).toLocaleString("en-IN", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  });

export const pct = (n: number, digits = 2) => `${(Number.isFinite(n) ? n : 0).toFixed(digits)}%`;

export const grams = (n: number) =>
  `${(Number.isFinite(n) ? n : 0).toLocaleString("en-IN", { minimumFractionDigits: 3, maximumFractionDigits: 3 })} g`;
