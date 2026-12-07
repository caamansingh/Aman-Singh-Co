"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { Layout, NumberField, Stat, Table } from "./parts";

export default function Emi() {
  const [principal, setPrincipal] = useState(2500000);
  const [rate, setRate] = useState(9.5);
  const [years, setYears] = useState(10);

  const months = Math.max(1, Math.round(years * 12));
  const i = rate / 12 / 100;
  const emi = i === 0 ? principal / months : (principal * i * (1 + i) ** months) / ((1 + i) ** months - 1);
  const total = emi * months;

  const schedule: (string | number)[][] = [];
  let balance = principal;
  for (let y = 1; y <= Math.ceil(months / 12); y++) {
    let pInt = 0;
    let pPrin = 0;
    for (let m = 0; m < 12 && (y - 1) * 12 + m < months; m++) {
      const int = balance * i;
      const prin = emi - int;
      pInt += int;
      pPrin += prin;
      balance -= prin;
    }
    schedule.push([`Year ${y}`, inr(pPrin), inr(pInt), inr(Math.max(0, balance))]);
  }

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Loan amount (₹)" value={principal} onChange={setPrincipal} step="10000" />
          <NumberField label="Interest rate (annual)" value={rate} onChange={setRate} suffix="%" />
          <NumberField label="Tenure" value={years} onChange={setYears} suffix="years" />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Monthly EMI" value={inr(emi)} />
            <Stat label="Total interest" value={inr(total - principal)} />
            <Stat label="Total payable" value={inr(total)} />
          </div>
          <Table head={["Period", "Principal", "Interest", "Balance"]} rows={schedule} />
        </>
      }
    />
  );
}
