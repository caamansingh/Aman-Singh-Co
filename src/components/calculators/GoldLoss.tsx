"use client";

import { useState } from "react";
import { grams, inr, pct } from "@/lib/tax";
import { safeDiv } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Table } from "./parts";

const PROCESSES = ["Casting", "Filing", "Setting", "Polishing"] as const;

type Row = { issue: number; receipt: number };

const DEFAULTS: Row[] = [
  { issue: 1000, receipt: 992.5 },
  { issue: 992.5, receipt: 985.2 },
  { issue: 985.2, receipt: 983.9 },
  { issue: 983.9, receipt: 978.4 },
];

export default function GoldLoss() {
  const [rows, setRows] = useState<Row[]>(DEFAULTS);
  const [purity, setPurity] = useState(75);
  const [rate, setRate] = useState(7800);

  const update = (i: number, key: keyof Row, v: number) =>
    setRows((prev) => prev.map((r, j) => (j === i ? { ...r, [key]: v } : r)));

  const calc = rows.map((r) => {
    const loss = r.issue - r.receipt;
    return { ...r, loss, lossPct: safeDiv(loss, r.issue) * 100, fine: (loss * purity) / 100 };
  });
  const totalLoss = calc.reduce((s, r) => s + r.loss, 0);
  const totalFine = (totalLoss * purity) / 100;
  const firstIssue = rows[0]?.issue ?? 0;
  const totalPct = safeDiv(totalLoss, firstIssue) * 100;

  return (
    <Layout
      inputs={
        <>
          {PROCESSES.map((p, i) => (
            <div key={p} className="grid grid-cols-2 gap-3">
              <NumberField label={`${p} — issued`} value={rows[i].issue} onChange={(v) => update(i, "issue", v)} suffix="g" />
              <NumberField label={`${p} — received`} value={rows[i].receipt} onChange={(v) => update(i, "receipt", v)} suffix="g" />
            </div>
          ))}
          <NumberField label="Purity of metal" value={purity} onChange={setPurity} suffix="%" />
          <NumberField label="24K gold rate per gram (₹)" value={rate} onChange={setRate} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Total loss (gross)" value={grams(totalLoss)} />
            <Stat label="Total loss (fine)" value={grams(totalFine)} />
            <Stat label="Value of fine loss" value={inr(totalFine * rate)} />
          </div>
          <Table
            head={["Process", "Issued", "Received", "Loss", "Loss %", "Fine loss"]}
            rows={[
              ...calc.map((r, i) => [PROCESSES[i], grams(r.issue), grams(r.receipt), grams(r.loss), pct(r.lossPct, 3), grams(r.fine)]),
              ["Total", "", "", grams(totalLoss), pct(totalPct, 3), grams(totalFine)],
            ]}
          />
          <Note>
            Loss % for each process is on the weight issued to that process; the total % is on the weight issued to the
            first process (casting). A negative loss means the department returned more than it was issued — check
            for unrecorded issues or stones / findings added. Weights are net of stones.
          </Note>
        </>
      }
    />
  );
}
