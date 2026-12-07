"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { Layout, NumberField, SelectField, Stat, Table, Workings } from "./parts";

const PURITIES = [
  { value: "91.6", label: "22K (91.6%)" },
  { value: "75", label: "18K (75.0%)" },
  { value: "58.5", label: "14K (58.5%)" },
  { value: "37.5", label: "9K (37.5%)" },
  { value: "99.9", label: "24K (99.9%)" },
  { value: "custom", label: "Custom purity" },
];

const g = (n: number) => `${n.toLocaleString("en-IN", { minimumFractionDigits: 3, maximumFractionDigits: 3 })} g`;

export default function FineGold() {
  const [weight, setWeight] = useState(100);
  const [purity, setPurity] = useState("91.6");
  const [custom, setCustom] = useState(92.5);
  const [rate, setRate] = useState(7800);

  const pct = purity === "custom" ? custom : Number(purity);
  const fine = (weight * pct) / 100;
  const value = fine * rate;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Gross weight" value={weight} onChange={setWeight} suffix="g" />
          <SelectField label="Karat / purity" value={purity} onChange={setPurity} options={PURITIES} />
          {purity === "custom" && <NumberField label="Custom purity" value={custom} onChange={setCustom} suffix="%" />}
          <NumberField label="24K gold rate per gram (₹)" value={rate} onChange={setRate} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Fine gold content" value={g(fine)} />
            <Stat label="Value of fine gold" value={inr(value)} />
            <Stat label="Alloy content" value={g(weight - fine)} />
          </div>
          <Table
            head={["Purity", "Weight with same fine gold"]}
            rows={[99.9, 91.6, 75, 58.5].map((p) => [`${p}%`, g((fine * 100) / p)])}
          />
          <Workings
            lines={[
              `Fine gold = ${weight} g × ${pct}% = ${g(fine)}`,
              `Value = ${g(fine)} × ${inr(rate)} = ${inr(value)}`,
            ]}
          />
        </>
      }
    />
  );
}
