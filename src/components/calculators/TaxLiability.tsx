"use client";

import { useState } from "react";
import { computeTax, inr, pct, RULES, slabBreakdown, TAX_YEAR, TAX_YEARS, type Regime, type TaxYear } from "@/lib/tax";
import { pos, REGIME_OPTIONS, YES_NO } from "@/lib/tax-extra";
import { sec } from "@/lib/sections";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings, YearField } from "./parts";

export default function TaxLiability() {
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);
  const [regime, setRegime] = useState<Regime>("new");
  const [gti, setGti] = useState(2000000);
  const [salaried, setSalaried] = useState<"yes" | "no">("yes");
  const [deductions, setDeductions] = useState(0);
  const [tds, setTds] = useState(150000);
  const [advance, setAdvance] = useState(50000);

  const r = computeTax(pos(gti), regime, { year, deductions: pos(deductions), salaried: salaried === "yes" });
  const slabs = slabBreakdown(r.taxable, RULES[year][regime].slabs);
  const paid = pos(tds) + pos(advance);
  const net = r.total - paid;
  const yearLabel = TAX_YEARS.find((y) => y.value === year)?.label ?? year;

  const slabRows = slabs.map((s) => [
    `${inr(s.from)} - ${Number.isFinite(s.to) ? inr(s.to) : "above"}`,
    pct(s.rate * 100, 0),
    inr(s.to - s.from),
    inr(s.tax),
  ]);

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={setYear} />
          <SelectField label="Tax regime" value={regime} onChange={setRegime} options={REGIME_OPTIONS} />
          <NumberField label="Gross total income (₹)" value={gti} onChange={setGti} step="10000" />
          <SelectField label="Includes salary (standard deduction)?" value={salaried} onChange={setSalaried} options={YES_NO} />
          {regime === "old" && (
            <NumberField label="Chapter VI-A deductions (₹)" value={deductions} onChange={setDeductions} step="1000" />
          )}
          <NumberField label="TDS / TCS (₹)" value={tds} onChange={setTds} step="1000" />
          <NumberField label="Advance tax / self-assessment tax paid (₹)" value={advance} onChange={setAdvance} step="1000" />
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">
            {yearLabel} · {regime === "new" ? "New regime" : "Old regime"}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Total tax liability" value={inr(r.total)} />
            <Stat label="Taxes paid" value={inr(paid)} />
            <Stat primary label={net >= 0 ? "Net tax payable" : "Refund due"} value={inr(Math.abs(net))} />
          </div>
          <Table head={["Slab", "Rate", "Income in slab", "Tax"]} rows={slabRows.length ? slabRows : [["Nil taxable income", "-", inr(0), inr(0)]]} />
          <Workings
            lines={[
              `Gross total income: ${inr(r.gross)}`,
              `Less: standard deduction: ${inr(r.standardDeduction)}`,
              `Less: Chapter VI-A: ${inr(r.deductions)}`,
              `Taxable income: ${inr(r.taxable)}`,
              `Tax on slabs: ${inr(r.slabTax)}`,
              `Less: rebate u/s ${sec(year, "87A")}: ${inr(r.rebate)}`,
              `Add: surcharge: ${inr(r.surcharge)}`,
              `Add: cess at 4%: ${inr(r.cess)}`,
              `Total tax liability: ${inr(r.total)}`,
              `Less: TDS / TCS: ${inr(pos(tds))}`,
              `Less: advance / SA tax: ${inr(pos(advance))}`,
              `${net >= 0 ? "Net payable" : "Refund"}: ${inr(Math.abs(net))}`,
            ]}
          />
          <Note>
            For a resident individual below 60, with normal-rate income only. Deductions are ignored in the new regime. In the
            new regime the section {sec(year, "87A")} rebate includes marginal relief just above the rebate limit, and surcharge includes marginal
            relief. Interest u/s {sec(year, "234A")} / {sec(year, "234B")} / {sec(year, "234C")} is not computed.
          </Note>
        </>
      }
    />
  );
}
