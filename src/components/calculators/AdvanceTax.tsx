"use client";

import { useState } from "react";
import { inr, TAX_YEAR, TAX_YEARS, type TaxYear } from "@/lib/tax";
import { sec } from "@/lib/sections";
import { Layout, NumberField, SelectField, Stat, Table, YearField } from "./parts";

const schedule = (year: number) => [
  { due: `15 Jun ${year}`, cumulative: 15 },
  { due: `15 Sep ${year}`, cumulative: 45 },
  { due: `15 Dec ${year}`, cumulative: 75 },
  { due: `15 Mar ${year + 1}`, cumulative: 100 },
];

export default function AdvanceTax() {
  const [taxYear, setTaxYear] = useState<TaxYear>(TAX_YEAR);
  const year = Number(taxYear.slice(0, 4));
  const [liability, setLiability] = useState(500000);
  const [tds, setTds] = useState(120000);
  const [scheme, setScheme] = useState<"regular" | "presumptive">("regular");

  const net = Math.max(0, liability - tds);
  const required = net >= 10000;
  const plan = scheme === "presumptive" ? [{ due: `15 Mar ${year + 1}`, cumulative: 100 }] : schedule(year);

  const rows = plan.map((p, i) => {
    const cum = (net * p.cumulative) / 100;
    const prevCum = i === 0 ? 0 : (net * plan[i - 1].cumulative) / 100;
    const inst = cum - prevCum;
    return [p.due, `${p.cumulative}%`, inr(inst), inr(cum)];
  });

  return (
    <Layout
      inputs={
        <>
          <YearField value={taxYear} onChange={setTaxYear} />
          <NumberField label="Estimated tax for the year (₹)" value={liability} onChange={setLiability} step="1000" />
          <NumberField label="TDS / TCS expected (₹)" value={tds} onChange={setTds} step="1000" />
          <SelectField
            label="Taxpayer type"
            value={scheme}
            onChange={setScheme}
            options={[
              { value: "regular", label: "Regular (four instalments)" },
              { value: "presumptive", label: `Presumptive - section ${[...new Set([sec(taxYear, "44AD"), sec(taxYear, "44ADA")])].join(" / ")} (single instalment)` },
            ]}
          />
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">
            {TAX_YEARS.find((y) => y.value === taxYear)?.label}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat primary label="Advance tax payable" value={inr(net)} />
            <Stat label="Advance tax required?" value={required ? "Yes" : "No - below ₹10,000"} />
          </div>
          {required && <Table head={["Due date", "Cumulative", "Instalment", "Paid by date"]} rows={rows} />}
          <p className="t-fine mt-5">
            Shortfalls attract interest under sections {sec(taxYear, "234B")} and {sec(taxYear, "234C")}. Resident senior citizens without business income
            are not required to pay advance tax.
          </p>
        </>
      }
    />
  );
}
