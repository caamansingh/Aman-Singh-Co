"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { Layout, Note, NumberField, SelectField, Stat, Table } from "./parts";

type Kind = "simple" | "compound";
type Freq = "1" | "2" | "4" | "12";

const KINDS: { value: Kind; label: string }[] = [
  { value: "compound", label: "Compound interest" },
  { value: "simple", label: "Simple interest" },
];

const FREQS: { value: Freq; label: string }[] = [
  { value: "1", label: "Yearly" },
  { value: "2", label: "Half-yearly" },
  { value: "4", label: "Quarterly" },
  { value: "12", label: "Monthly" },
];

export default function LoanInterest() {
  const [principal, setPrincipal] = useState(1000000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(5);
  const [kind, setKind] = useState<Kind>("compound");
  const [freq, setFreq] = useState<Freq>("4");

  const n = Number(freq);
  const r = rate / 100;
  const t = Math.max(0, Math.min(years, 100));
  const amountAt = (time: number) => (kind === "simple" ? principal * (1 + r * time) : principal * (1 + r / n) ** (n * time));

  const maturity = amountAt(t);
  const interest = maturity - principal;
  const effective = kind === "compound" ? ((1 + r / n) ** n - 1) * 100 : rate;

  const rows: (string | number)[][] = [];
  let prev = principal;
  for (let y = 1; y <= Math.ceil(t); y++) {
    const time = Math.min(y, t);
    const bal = amountAt(time);
    rows.push([time < y ? `Year ${y} (part)` : `Year ${y}`, inr(prev), inr(bal - prev), inr(bal)]);
    prev = bal;
  }

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Principal (₹)" value={principal} onChange={setPrincipal} step="10000" />
          <NumberField label="Interest rate (annual)" value={rate} onChange={setRate} suffix="%" />
          <NumberField label="Tenure" value={years} onChange={setYears} suffix="years" />
          <SelectField label="Interest type" value={kind} onChange={setKind} options={KINDS} />
          {kind === "compound" && <SelectField label="Compounding" value={freq} onChange={setFreq} options={FREQS} />}
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Maturity amount" value={inr(maturity)} />
            <Stat label="Total interest" value={inr(interest)} />
            <Stat label="Effective annual rate" value={pct(effective)} />
          </div>
          <Table head={["Period", "Opening", "Interest", "Closing"]} rows={rows} />
          <Note>
            Interest is accrued and not paid out until maturity. For a part year under compound interest, compounding
            is applied for the fraction of the period. Tenure is capped at 100 years.
          </Note>
        </>
      }
    />
  );
}
