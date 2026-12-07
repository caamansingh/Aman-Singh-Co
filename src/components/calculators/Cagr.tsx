"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { num, safeDiv } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Workings } from "./parts";

export default function Cagr() {
  const [start, setStart] = useState(1000000);
  const [end, setEnd] = useState(1850000);
  const [years, setYears] = useState(5);

  const valid = start > 0 && end >= 0 && years > 0;
  const cagr = valid ? ((end / start) ** (1 / years) - 1) * 100 : 0;
  const absolute = safeDiv(end - start, start) * 100;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Beginning value (₹)" value={start} onChange={setStart} />
          <NumberField label="Ending value (₹)" value={end} onChange={setEnd} />
          <NumberField label="Period" value={years} onChange={setYears} suffix="years" />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="CAGR" value={pct(cagr)} />
            <Stat label="Absolute return" value={pct(absolute)} />
            <Stat label="Gain" value={inr(end - start)} />
          </div>
          <Workings
            lines={[
              `CAGR = (${inr(end)} ÷ ${inr(start)})^(1 ÷ ${num(years)}) − 1 = ${pct(cagr)}`,
              `Absolute return = (${inr(end)} − ${inr(start)}) ÷ ${inr(start)} = ${pct(absolute)}`,
            ]}
          />
          {!valid && <Note>Enter a beginning value and a period greater than zero.</Note>}
        </>
      }
    />
  );
}
