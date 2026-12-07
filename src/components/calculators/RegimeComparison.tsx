"use client";

import { useState } from "react";
import { computeTax, inr, TAX_YEAR, TAX_YEARS, type TaxResult, type TaxYear } from "@/lib/tax";
import { Layout, NumberField, Stat, Table, YearField } from "./parts";

export default function RegimeComparison() {
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);
  const [gross, setGross] = useState(1800000);
  const [d80c, setD80c] = useState(150000);
  const [d80d, setD80d] = useState(25000);
  const [hra, setHra] = useState(0);
  const [other, setOther] = useState(0);

  const oldDeductions = Math.min(d80c, 150000) + d80d + hra + other;
  const n = computeTax(gross, "new", { year });
  const o = computeTax(gross, "old", { year, deductions: oldDeductions });
  const saving = Math.abs(n.total - o.total);
  const better = n.total <= o.total ? "New regime" : "Old regime";

  const row = (label: string, f: (r: TaxResult) => number) => [label, inr(f(n)), inr(f(o))];

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={setYear} />
          <NumberField label="Annual gross salary (₹)" value={gross} onChange={setGross} step="1000" />
          <NumberField label="Section 80C (₹, max 1.5 lakh)" value={d80c} onChange={setD80c} step="1000" />
          <NumberField label="Section 80D (₹)" value={d80d} onChange={setD80d} step="1000" />
          <NumberField label="HRA exemption (₹)" value={hra} onChange={setHra} step="1000" />
          <NumberField label="Other old-regime deductions (₹)" value={other} onChange={setOther} step="1000" />
        </>
      }
      results={
        <>
          <p className="mb-4 text-xs tracking-[0.16em] text-muted uppercase">
            {TAX_YEARS.find((y) => y.value === year)?.label}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="New regime" value={inr(n.total)} />
            <Stat label="Old regime" value={inr(o.total)} />
            <Stat primary label={`${better} saves`} value={inr(saving)} />
          </div>
          <Table
            head={["", "New regime", "Old regime"]}
            rows={[
              row("Gross salary", (r) => r.gross),
              row("Standard deduction", (r) => r.standardDeduction),
              row("Chapter VI-A / HRA", (r) => r.deductions),
              row("Taxable income", (r) => r.taxable),
              row("Tax on slabs", (r) => r.slabTax),
              row("Rebate u/s 87A", (r) => r.rebate),
              row("Surcharge", (r) => r.surcharge),
              row("Health & education cess (4%)", (r) => r.cess),
              row("Total tax payable", (r) => r.total),
            ]}
          />
        </>
      }
    />
  );
}

/** Compact version for the home page. */
export function QuickRegime() {
  const [gross, setGross] = useState(1800000);
  const n = computeTax(gross, "new").total;
  const o = computeTax(gross, "old").total;
  return (
    <div className="border border-line bg-white p-6 sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-serif text-2xl text-ink">Old vs new regime</p>
        <span className="text-xs tracking-wide text-muted uppercase">Tax Year {TAX_YEAR}</span>
      </div>
      <NumberField label="Annual gross salary (₹)" value={gross} onChange={setGross} step="10000" />
      <dl className="mt-6 divide-y divide-line border-y border-line">
        <div className="flex items-baseline justify-between py-4">
          <dt>New regime</dt>
          <dd className={`font-serif text-2xl ${n <= o ? "text-ink" : "text-muted"}`}>{inr(n)}</dd>
        </div>
        <div className="flex items-baseline justify-between py-4">
          <dt>Old regime (no deductions)</dt>
          <dd className={`font-serif text-2xl ${o < n ? "text-ink" : "text-muted"}`}>{inr(o)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs text-muted">Indicative. Includes standard deduction, rebate, surcharge and 4% cess.</p>
    </div>
  );
}
