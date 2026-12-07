"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { Layout, NumberField, Stat, Workings } from "./parts";

const g = (n: number) => `${n.toLocaleString("en-IN", { minimumFractionDigits: 3, maximumFractionDigits: 3 })} g`;
const pc = (n: number) => `${(Number.isFinite(n) ? n : 0).toFixed(2)}%`;

export default function GoldWastage() {
  const [issued, setIssued] = useState(1000);
  const [finished, setFinished] = useState(962);
  const [recovered, setRecovered] = useState(18);
  const [purity, setPurity] = useState(91.6);
  const [norm, setNorm] = useState(1.5);
  const [rate, setRate] = useState(7800);

  const gross = Math.max(0, issued - finished);
  const net = Math.max(0, gross - recovered);
  const grossPct = issued ? (gross / issued) * 100 : 0;
  const netPct = issued ? (net / issued) * 100 : 0;
  const allowed = (issued * norm) / 100;
  const excess = net - allowed;
  const excessFine = (Math.max(0, excess) * purity) / 100;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Gold issued to process" value={issued} onChange={setIssued} suffix="g" />
          <NumberField label="Finished goods received" value={finished} onChange={setFinished} suffix="g" />
          <NumberField label="Scrap / dust recovered" value={recovered} onChange={setRecovered} suffix="g" />
          <NumberField label="Purity of metal" value={purity} onChange={setPurity} suffix="%" />
          <NumberField label="Allowed wastage norm" value={norm} onChange={setNorm} suffix="%" />
          <NumberField label="24K gold rate per gram (₹)" value={rate} onChange={setRate} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat label="Gross wastage" value={`${g(gross)} · ${pc(grossPct)}`} />
            <Stat primary label="Net wastage" value={`${g(net)} · ${pc(netPct)}`} />
            <Stat label="Allowed at norm" value={g(allowed)} />
            <Stat
              label={excess > 0 ? "Excess over norm (fine value)" : "Within norm by"}
              value={excess > 0 ? inr(excessFine * rate) : g(-excess)}
            />
          </div>
          {excess > 0 && (
            <p className="mt-5 border-l-2 border-brass bg-white px-4 py-3 text-sm">
              Net wastage exceeds the allowed norm by {g(excess)} ({g(excessFine)} fine gold). Review process-wise loss
              and the recovery cycle.
            </p>
          )}
          <Workings
            lines={[
              `Gross wastage = ${issued} − ${finished} = ${g(gross)}`,
              `Net wastage = ${g(gross)} − ${recovered} recovered = ${g(net)}`,
              `Allowed = ${issued} g × ${norm}% = ${g(allowed)}`,
              `Excess fine gold = ${g(Math.max(0, excess))} × ${purity}% = ${g(excessFine)}`,
            ]}
          />
        </>
      }
    />
  );
}
