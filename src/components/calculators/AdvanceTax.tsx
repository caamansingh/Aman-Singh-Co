"use client";

import { useState } from "react";
import { inr, TAX_YEAR } from "@/lib/tax";
import { Layout, NumberField, SelectField, Stat, Table } from "./parts";

const year = Number(TAX_YEAR.slice(0, 4));

const REGULAR = [
  { due: `15 Jun ${year}`, cumulative: 15 },
  { due: `15 Sep ${year}`, cumulative: 45 },
  { due: `15 Dec ${year}`, cumulative: 75 },
  { due: `15 Mar ${year + 1}`, cumulative: 100 },
];

export default function AdvanceTax() {
  const [liability, setLiability] = useState(500000);
  const [tds, setTds] = useState(120000);
  const [scheme, setScheme] = useState<"regular" | "presumptive">("regular");

  const net = Math.max(0, liability - tds);
  const required = net >= 10000;
  const plan = scheme === "presumptive" ? [{ due: `15 Mar ${year + 1}`, cumulative: 100 }] : REGULAR;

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
          <NumberField label="Estimated tax for the year (₹)" value={liability} onChange={setLiability} step="1000" />
          <NumberField label="TDS / TCS expected (₹)" value={tds} onChange={setTds} step="1000" />
          <SelectField
            label="Taxpayer type"
            value={scheme}
            onChange={setScheme}
            options={[
              { value: "regular", label: "Regular (four instalments)" },
              { value: "presumptive", label: "Presumptive - 44AD / 44ADA (single instalment)" },
            ]}
          />
        </>
      }
      results={
        <>
          <p className="mb-4 text-xs tracking-[0.16em] text-muted uppercase">Tax Year {TAX_YEAR}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat primary label="Advance tax payable" value={inr(net)} />
            <Stat label="Advance tax required?" value={required ? "Yes" : "No - below ₹10,000"} />
          </div>
          {required && <Table head={["Due date", "Cumulative", "Instalment", "Paid by date"]} rows={rows} />}
          <p className="mt-5 text-xs text-muted">
            Shortfalls attract interest under sections 234B and 234C. Resident senior citizens without business income
            are not required to pay advance tax.
          </p>
        </>
      }
    />
  );
}
