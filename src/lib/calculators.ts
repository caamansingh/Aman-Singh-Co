export type CalcGroup = "Income Tax" | "GST" | "Business & Finance" | "Gems & Jewellery";

export type CalcEntry = {
  slug: string;
  title: string;
  summary: string;
  group: CalcGroup;
};

// Slugs match the URLs of the previous site.
export const calculators: CalcEntry[] = [
  // Income tax
  { group: "Income Tax", slug: "income-tax", title: "Individual Income Tax Calculator", summary: "Total tax under both regimes with surcharge, rebate and cess." },
  { group: "Income Tax", slug: "regime-comparison", title: "Old vs New Regime Comparison", summary: "Side-by-side comparison to identify the lower-tax regime." },
  { group: "Income Tax", slug: "salary-tax", title: "Salary Income Tax Calculator", summary: "From salary components to tax, including HRA and professional tax." },
  { group: "Income Tax", slug: "business-tax", title: "Business & Profession Tax Calculator", summary: "Presumptive taxation (44AD / 44ADA) or regular books of account." },
  { group: "Income Tax", slug: "capital-gains", title: "Capital Gains Tax Calculator", summary: "Short and long-term gains on equity, property and other assets." },
  { group: "Income Tax", slug: "house-property", title: "House Property Income Calculator", summary: "Net annual value, standard deduction and interest." },
  { group: "Income Tax", slug: "advance-tax", title: "Advance Tax Calculator", summary: "Instalment-wise advance tax schedule." },
  { group: "Income Tax", slug: "tds", title: "TDS Calculator", summary: "TDS by section with threshold check." },
  { group: "Income Tax", slug: "hra", title: "HRA Exemption Calculator", summary: "Exemption under section 10(13A) - old regime." },
  { group: "Income Tax", slug: "deductions", title: "Section 80C & Other Deductions Calculator", summary: "Eligible deductions after statutory caps and estimated saving." },
  { group: "Income Tax", slug: "tax-liability", title: "Tax Liability Calculator", summary: "Detailed liability under a chosen regime with slab workings." },
  { group: "Income Tax", slug: "interest-234", title: "Interest u/s 234A, 234B & 234C", summary: "Interest for late filing and default / deferment of advance tax." },
  // GST
  { group: "GST", slug: "gst-amount", title: "GST Amount Calculator", summary: "GST on a taxable value with CGST/SGST or IGST split." },
  { group: "GST", slug: "gst-inclusive", title: "GST Inclusive / Exclusive Calculator", summary: "Extract GST from an inclusive price or add it to an exclusive one." },
  { group: "GST", slug: "gst-rcm", title: "Reverse Charge Mechanism Calculator", summary: "Tax payable by the recipient under RCM and ITC eligibility." },
  { group: "GST", slug: "itc-reconciliation", title: "ITC Eligibility & Reconciliation Tool", summary: "Books vs GSTR-2B with blocked credit and reversals." },
  { group: "GST", slug: "gst-interest", title: "Interest on Delayed GST Payment", summary: "Interest under section 50 of the CGST Act." },
  { group: "GST", slug: "gst-late-fee", title: "GST Late Fee Calculator", summary: "Late fee for delayed GSTR-3B / GSTR-1." },
  { group: "GST", slug: "gst-composition", title: "GST Composition Scheme Calculator", summary: "Eligibility and tax under section 10." },
  // Business
  { group: "Business & Finance", slug: "gross-profit", title: "Gross Profit Margin Calculator", summary: "Gross profit and margin on revenue." },
  { group: "Business & Finance", slug: "net-profit", title: "Net Profit Margin Calculator", summary: "Net margin after all expenses." },
  { group: "Business & Finance", slug: "break-even", title: "Break-even Analysis", summary: "Units and sales value needed to break even." },
  { group: "Business & Finance", slug: "working-capital", title: "Working Capital Calculator", summary: "Net working capital, current and quick ratios." },
  { group: "Business & Finance", slug: "emi", title: "EMI Calculator", summary: "Monthly instalment with amortisation." },
  { group: "Business & Finance", slug: "loan-interest", title: "Loan Interest Calculator", summary: "Simple or compound interest on a loan." },
  { group: "Business & Finance", slug: "cagr", title: "CAGR Calculator", summary: "Compound annual growth rate." },
  { group: "Business & Finance", slug: "inventory-turnover", title: "Inventory Turnover Ratio", summary: "Turnover ratio and inventory holding days." },
  { group: "Business & Finance", slug: "roi", title: "Return on Investment Calculator", summary: "Absolute and annualised ROI." },
  // Jewellery
  { group: "Gems & Jewellery", slug: "jewellery-cost", title: "Jewellery Manufacturing Cost Calculator", summary: "Batch-level cost per gram for a manufacturing run." },
  { group: "Gems & Jewellery", slug: "gold-wastage", title: "Gold Wastage Calculator", summary: "Gross and net wastage against an allowed norm." },
  { group: "Gems & Jewellery", slug: "gold-loss", title: "Gold Loss Percentage Calculator", summary: "Process-wise loss between issue and receipt." },
  { group: "Gems & Jewellery", slug: "fine-gold", title: "Fine Gold Conversion Calculator", summary: "Convert any karat to fine (24K) gold and value." },
  { group: "Gems & Jewellery", slug: "gold-rate-labour", title: "Gold Rate & Labour Cost Calculator", summary: "Price build-up from gold rate, making charges and GST." },
  { group: "Gems & Jewellery", slug: "diamond-cost", title: "Diamond Jewellery Manufacturing Cost Calculator", summary: "Full cost of a diamond-studded gold piece." },
  { group: "Gems & Jewellery", slug: "product-gp", title: "Product-wise Gross Profit Calculator", summary: "Gross profit on an individual design / SKU." },
  { group: "Gems & Jewellery", slug: "gold-reconciliation", title: "Gold Recovery & Reconciliation Calculator", summary: "Fine-gold reconciliation of a department or period." },
];

export const calcGroups: CalcGroup[] = ["Income Tax", "GST", "Business & Finance", "Gems & Jewellery"];

export function calcBySlug(slug: string) {
  return calculators.find((c) => c.slug === slug);
}
