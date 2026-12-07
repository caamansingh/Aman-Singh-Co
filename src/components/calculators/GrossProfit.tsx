"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { safeDiv } from "@/lib/calc-extra";
import { Layout, NumberField, SelectField, Stat, Workings } from "./parts";

type Method = "cogs" | "trading";

const METHODS: { value: Method; label: string }[] = [
  { value: "cogs", label: "Enter cost of goods sold" },
  { value: "trading", label: "Work out from stock and purchases" },
];

export default function GrossProfit() {
  const [method, setMethod] = useState<Method>("trading");
  const [revenue, setRevenue] = useState(50000000);
  const [cogsIn, setCogsIn] = useState(42000000);
  const [opening, setOpening] = useState(8000000);
  const [purchases, setPurchases] = useState(38000000);
  const [direct, setDirect] = useState(2500000);
  const [closing, setClosing] = useState(6500000);

  const cogs = method === "cogs" ? cogsIn : opening + purchases + direct - closing;
  const gp = revenue - cogs;
  const gpPct = safeDiv(gp, revenue) * 100;
  const markup = safeDiv(gp, cogs) * 100;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Revenue from operations (₹)" value={revenue} onChange={setRevenue} />
          <SelectField label="Cost of goods sold" value={method} onChange={setMethod} options={METHODS} />
          {method === "cogs" ? (
            <NumberField label="Cost of goods sold (₹)" value={cogsIn} onChange={setCogsIn} />
          ) : (
            <>
              <NumberField label="Opening stock (₹)" value={opening} onChange={setOpening} />
              <NumberField label="Purchases (₹)" value={purchases} onChange={setPurchases} />
              <NumberField label="Direct expenses (₹)" value={direct} onChange={setDirect} />
              <NumberField label="Closing stock (₹)" value={closing} onChange={setClosing} />
            </>
          )}
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Gross profit" value={inr(gp)} />
            <Stat label="GP %" value={pct(gpPct)} />
            <Stat label="Markup on cost" value={pct(markup)} />
          </div>
          <Workings
            lines={[
              ...(method === "trading"
                ? [`COGS = ${inr(opening)} + ${inr(purchases)} + ${inr(direct)} − ${inr(closing)} = ${inr(cogs)}`]
                : [`COGS = ${inr(cogs)}`]),
              `Gross profit = ${inr(revenue)} − ${inr(cogs)} = ${inr(gp)}`,
              `GP % = ${inr(gp)} ÷ ${inr(revenue)} = ${pct(gpPct)}`,
              `Markup = ${inr(gp)} ÷ ${inr(cogs)} = ${pct(markup)}`,
            ]}
          />
        </>
      }
    />
  );
}
