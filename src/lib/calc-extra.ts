// Shared helpers for the jewellery and business calculators.

/** Division that returns 0 instead of NaN / Infinity. */
export const safeDiv = (a: number, b: number) => {
  if (!b) return 0;
  const r = a / b;
  return Number.isFinite(r) ? r : 0;
};

/** Plain number with fixed decimals, Indian grouping. */
export const num = (n: number, digits = 2) =>
  (Number.isFinite(n) ? n : 0).toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Ratio such as 1.85x / 1.85:1. */
export const times = (n: number, digits = 2) => `${num(n, digits)}x`;

export type Karat = "24" | "22" | "18" | "14" | "9" | "custom";

export const KARATS: { value: Karat; label: string }[] = [
  { value: "22", label: "22K (91.6%)" },
  { value: "18", label: "18K (75.0%)" },
  { value: "14", label: "14K (58.5%)" },
  { value: "9", label: "9K (37.5%)" },
  { value: "24", label: "24K (99.9%)" },
  { value: "custom", label: "Custom purity" },
];

const KARAT_PCT: Record<Exclude<Karat, "custom">, number> = { "24": 99.9, "22": 91.6, "18": 75, "14": 58.5, "9": 37.5 };

/** Purity % for a karat selection. */
export const karatPurity = (k: Karat, custom: number) => (k === "custom" ? custom : KARAT_PCT[k]);
