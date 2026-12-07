// Income-tax rules for individuals (resident, below 60), Tax Year 2026-27
// (FY 2026-27). Verify against the Finance Act before relying on results.

export const TAX_YEAR = "2026-27";

type Slab = { upTo: number; rate: number };

const NEW_SLABS: Slab[] = [
  { upTo: 400000, rate: 0 },
  { upTo: 800000, rate: 0.05 },
  { upTo: 1200000, rate: 0.1 },
  { upTo: 1600000, rate: 0.15 },
  { upTo: 2000000, rate: 0.2 },
  { upTo: 2400000, rate: 0.25 },
  { upTo: Infinity, rate: 0.3 },
];

const OLD_SLABS: Slab[] = [
  { upTo: 250000, rate: 0 },
  { upTo: 500000, rate: 0.05 },
  { upTo: 1000000, rate: 0.2 },
  { upTo: Infinity, rate: 0.3 },
];

export type Regime = "new" | "old";

export const REGIME_RULES = {
  new: { standardDeduction: 75000, rebateLimit: 1200000, maxRebate: 60000, slabs: NEW_SLABS },
  old: { standardDeduction: 50000, rebateLimit: 500000, maxRebate: 12500, slabs: OLD_SLABS },
};

function slabTax(income: number, slabs: Slab[]) {
  let tax = 0;
  let lower = 0;
  for (const s of slabs) {
    if (income <= lower) break;
    tax += (Math.min(income, s.upTo) - lower) * s.rate;
    lower = s.upTo;
  }
  return tax;
}

function surchargeRate(income: number, regime: Regime) {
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

/** Tax on salary income. `deductions` (80C, 80D, HRA etc.) apply to the old regime only. */
export function computeTax(gross: number, regime: Regime, deductions = 0, salaried = true): TaxResult {
  const r = REGIME_RULES[regime];
  const std = salaried ? Math.min(r.standardDeduction, gross) : 0;
  const ded = regime === "old" ? Math.max(0, deductions) : 0;
  const taxable = Math.max(0, gross - std - ded);
  const base = slabTax(taxable, r.slabs);

  let rebate = 0;
  if (taxable <= r.rebateLimit) {
    rebate = Math.min(base, r.maxRebate);
  } else if (regime === "new") {
    // Marginal relief: tax cannot exceed the income above the rebate limit.
    const excess = taxable - r.rebateLimit;
    if (base > excess) rebate = base - excess;
  }
  const afterRebate = base - rebate;
  const surcharge = afterRebate * surchargeRate(taxable, regime);
  const cess = (afterRebate + surcharge) * 0.04;
  const total = Math.round(afterRebate + surcharge + cess);
  return {
    gross,
    standardDeduction: std,
    deductions: ded,
    taxable,
    slabTax: base,
    rebate,
    surcharge,
    cess,
    total,
  };
}

export const inr = (n: number, digits = 0) =>
  "₹" +
  (Number.isFinite(n) ? n : 0).toLocaleString("en-IN", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  });
