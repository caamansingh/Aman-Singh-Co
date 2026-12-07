"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { num, safeDiv } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Workings } from "./parts";

export default function Roi() {
  const [invested, setInvested] = useState(500000);
  const [returned, setReturned] = useState(680000);
  const [years, setYears] = useState(2.5);

  const gain = returned - invested;
  const absolute = safeDiv(gain, invested) * 100;
  const valid = invested > 0 && returned >= 0 && years > 0;
  const annual = valid ? ((returned / invested) ** (1 / years) - 1) * 100 : 0;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Amount invested (₹)" value={invested} onChange={setInvested} />
          <NumberField label="Amount returned (₹)" value={returned} onChange={setReturned} />
          <NumberField label="Holding period" value={years} onChange={setYears} suffix="years" />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Annualised ROI" value={pct(annual)} />
            <Stat label="Absolute ROI" value={pct(absolute)} />
            <Stat label="Gain" value={inr(gain)} />
          </div>
          <Workings
            lines={[
              `Absolute ROI = (${inr(returned)} − ${inr(invested)}) ÷ ${inr(invested)} = ${pct(absolute)}`,
              `Annualised ROI = (${inr(returned)} ÷ ${inr(invested)})^(1 ÷ ${num(years)}) − 1 = ${pct(annual)}`,
            ]}
          />
          <Note>
            Annualised ROI assumes a single investment at the start and a single amount returned at the end. For
            multiple cash flows, use XIRR instead.
          </Note>
        </>
      }
    />
  );
}
