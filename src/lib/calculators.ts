export type CalcGroup = "Income Tax" | "GST" | "Business & Finance" | "Gems & Jewellery";

export type CalcEntry = {
  title: string;
  summary: string;
  group: CalcGroup;
  /** Present when the calculator is live on this site. */
  slug?: string;
};

export const calculators: CalcEntry[] = [
  // Income tax
  { group: "Income Tax", title: "Old vs New Regime Comparison", summary: "Side-by-side comparison to identify the lower-tax regime.", slug: "regime-comparison" },
  { group: "Income Tax", title: "Advance Tax Calculator", summary: "Instalment-wise advance tax schedule.", slug: "advance-tax" },
  { group: "Income Tax", title: "Individual Income Tax Calculator", summary: "Total tax under both regimes with surcharge, rebate and cess." },
  { group: "Income Tax", title: "Salary Income Tax Calculator", summary: "From salary components to tax, including HRA and professional tax." },
  { group: "Income Tax", title: "Business & Profession Tax Calculator", summary: "Presumptive taxation (44AD / 44ADA) or regular books of account." },
  { group: "Income Tax", title: "Capital Gains Tax Calculator", summary: "Short and long-term gains on equity, property and other assets." },
  { group: "Income Tax", title: "House Property Income Calculator", summary: "Net annual value, standard deduction and interest." },
  { group: "Income Tax", title: "TDS Calculator", summary: "TDS by section with threshold check." },
  { group: "Income Tax", title: "HRA Exemption Calculator", summary: "Exemption under section 10(13A) - old regime." },
  { group: "Income Tax", title: "Section 80C & Other Deductions", summary: "Eligible deductions after statutory caps and estimated saving." },
  { group: "Income Tax", title: "Interest u/s 234A, 234B & 234C", summary: "Interest for late filing and default / deferment of advance tax." },
  // GST
  { group: "GST", title: "GST Inclusive / Exclusive Calculator", summary: "Extract GST from an inclusive price or add it to an exclusive one, with CGST/SGST or IGST split.", slug: "gst-inclusive" },
  { group: "GST", title: "Reverse Charge Mechanism Calculator", summary: "Tax payable by the recipient under RCM and ITC eligibility." },
  { group: "GST", title: "ITC Eligibility & Reconciliation", summary: "Books vs GSTR-2B with blocked credit and reversals." },
  { group: "GST", title: "Interest on Delayed GST Payment", summary: "Interest under section 50 of the CGST Act." },
  { group: "GST", title: "GST Late Fee Calculator", summary: "Late fee for delayed GSTR-3B / GSTR-1." },
  { group: "GST", title: "GST Composition Scheme Calculator", summary: "Eligibility and tax under section 10." },
  // Business
  { group: "Business & Finance", title: "EMI Calculator", summary: "Monthly instalment with year-wise amortisation.", slug: "emi" },
  { group: "Business & Finance", title: "Gross Profit Margin Calculator", summary: "Gross profit and margin on revenue." },
  { group: "Business & Finance", title: "Break-even Analysis", summary: "Units and sales value needed to break even." },
  { group: "Business & Finance", title: "Working Capital Calculator", summary: "Net working capital, current and quick ratios." },
  { group: "Business & Finance", title: "CAGR Calculator", summary: "Compound annual growth rate." },
  { group: "Business & Finance", title: "Inventory Turnover Ratio", summary: "Turnover ratio and inventory holding days." },
  { group: "Business & Finance", title: "Return on Investment Calculator", summary: "Absolute and annualised ROI." },
  // Jewellery
  { group: "Gems & Jewellery", title: "Fine Gold Conversion", summary: "Convert any karat to fine (24K) gold and value.", slug: "fine-gold" },
  { group: "Gems & Jewellery", title: "Gold Wastage Calculator", summary: "Gross and net wastage against an allowed norm.", slug: "gold-wastage" },
  { group: "Gems & Jewellery", title: "Gold Rate & Labour", summary: "Jewellery price from gold rate, making charges and GST." },
  { group: "Gems & Jewellery", title: "Diamond Jewellery Cost", summary: "Metal, diamond, labour and GST cost build-up." },
  { group: "Gems & Jewellery", title: "Product-wise GP", summary: "Gross profit by design after actual metal loss." },
  { group: "Gems & Jewellery", title: "Gold Recovery & Reconciliation", summary: "Fine-gold reconciliation across issue, WIP and recovery." },
];

export const calcGroups: CalcGroup[] = ["Gems & Jewellery", "Income Tax", "GST", "Business & Finance"];

export function calcBySlug(slug: string) {
  return calculators.find((c) => c.slug === slug);
}
