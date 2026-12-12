"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { safeDiv } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Table } from "./parts";

export default function NetProfit() {
  const [revenue, setRevenue] = useState(50000000);
  const [cogs, setCogs] = useState(42000000);
  const [opex, setOpex] = useState(3500000);
  const [interest, setInterest] = useState(900000);
  const [dep, setDep] = useState(400000);
  const [taxRate, setTaxRate] = useState(25.17);

  const gp = revenue - cogs;
  const ebitda = gp - opex;
  const ebit = ebitda - dep;
  const pbt = ebit - interest;
  const tax = (Math.max(0, pbt) * taxRate) / 100;
  const pat = pbt - tax;
  const m = (n: number) => pct(safeDiv(n, revenue) * 100);

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Revenue (₹)" value={revenue} onChange={setRevenue} />
          <NumberField label="Cost of goods sold (₹)" value={cogs} onChange={setCogs} />
          <NumberField label="Operating expenses (₹)" value={opex} onChange={setOpex} />
          <NumberField label="Depreciation (₹)" value={dep} onChange={setDep} />
          <NumberField label="Interest (₹)" value={interest} onChange={setInterest} />
          <NumberField label="Tax rate on profit" value={taxRate} onChange={setTaxRate} suffix="%" />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat primary label="Profit after tax" value={inr(pat)} />
            <Stat label="Net margin" value={m(pat)} />
            <Stat label="EBITDA" value={`${inr(ebitda)} · ${m(ebitda)}`} />
            <Stat label="Profit before tax" value={`${inr(pbt)} · ${m(pbt)}`} />
          </div>
          <Table
            head={["Line", "Amount", "Margin"]}
            rows={[
              ["Revenue", inr(revenue), m(revenue)],
              ["Less: cost of goods sold", inr(cogs), m(cogs)],
              ["Gross profit", inr(gp), m(gp)],
              ["Less: operating expenses", inr(opex), m(opex)],
              ["EBITDA", inr(ebitda), m(ebitda)],
              ["Less: depreciation", inr(dep), m(dep)],
              ["EBIT", inr(ebit), m(ebit)],
              ["Less: interest", inr(interest), m(interest)],
              ["Profit before tax", inr(pbt), m(pbt)],
              [`Less: tax @ ${pct(taxRate)}`, inr(tax), m(tax)],
              ["Profit after tax", inr(pat), m(pat)],
            ]}
          />
          <Note>
            Tax is a flat rate on profit before tax (25.17% is the effective rate for a company under section 200 of the Income-tax Act, 2025, earlier 115BAA);
            no tax is charged on a loss. Book profit and taxable profit usually differ — use this for margins, not for
            the tax return.
          </Note>
        </>
      }
    />
  );
}
