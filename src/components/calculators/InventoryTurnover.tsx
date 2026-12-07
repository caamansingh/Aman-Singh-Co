"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { num, safeDiv, times } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Workings } from "./parts";

export default function InventoryTurnover() {
  const [cogs, setCogs] = useState(42000000);
  const [opening, setOpening] = useState(11000000);
  const [closing, setClosing] = useState(13000000);

  const avg = (opening + closing) / 2;
  const ratio = safeDiv(cogs, avg);
  const days = safeDiv(365, ratio);

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Cost of goods sold (₹)" value={cogs} onChange={setCogs} />
          <NumberField label="Opening inventory (₹)" value={opening} onChange={setOpening} />
          <NumberField label="Closing inventory (₹)" value={closing} onChange={setClosing} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Inventory turnover" value={times(ratio)} />
            <Stat label="Holding period" value={`${num(days, 0)} days`} />
            <Stat label="Average inventory" value={inr(avg)} />
          </div>
          <Workings
            lines={[
              `Average inventory = (${inr(opening)} + ${inr(closing)}) ÷ 2 = ${inr(avg)}`,
              `Turnover = ${inr(cogs)} ÷ ${inr(avg)} = ${times(ratio)}`,
              `Holding days = 365 ÷ ${num(ratio)} = ${num(days, 0)} days`,
            ]}
          />
          <Note>
            Use cost figures for both COGS and inventory. For a jewellery manufacturer, metal held on approval or with
            karigars should be included in inventory; a simple opening/closing average can understate stock if
            holdings swing during the year.
          </Note>
        </>
      }
    />
  );
}
