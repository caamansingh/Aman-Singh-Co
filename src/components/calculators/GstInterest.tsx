"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { daysLate, fmtDate, safe } from "@/lib/gst-extra";
import { Layout, Note, NumberField, SelectField, Stat, Workings } from "./parts";

type Kind = "late" | "itc18" | "itc24";

const KINDS: { value: Kind; label: string; rate: number }[] = [
  { value: "late", label: "Late payment of tax - s.50(1) @ 18%", rate: 18 },
  { value: "itc18", label: "ITC wrongly availed and utilised - s.50(3) @ 18% (notified rate)", rate: 18 },
  { value: "itc24", label: "Undue / excess ITC - s.50(3) @ 24% (ceiling in the Act)", rate: 24 },
];

function DateField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input type="date" className="field" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export default function GstInterest() {
  const [kind, setKind] = useState<Kind>("late");
  const [tax, setTax] = useState(100000);
  const [from, setFrom] = useState("2026-10-20");
  const [to, setTo] = useState("2026-12-07");

  const info = KINDS.find((k) => k.value === kind) ?? KINDS[0];
  const late = kind === "late";
  const amount = safe(tax);
  const days = daysLate(from, to);
  const interest = (amount * info.rate * days) / (100 * 365);

  return (
    <Layout
      inputs={
        <>
          <SelectField label="Type of interest" value={kind} onChange={setKind} options={KINDS} />
          <NumberField
            label={late ? "Tax paid late in cash (₹)" : "ITC wrongly availed and utilised (₹)"}
            value={tax}
            onChange={setTax}
          />
          <DateField label={late ? "Due date" : "Date ITC was utilised"} value={from} onChange={setFrom} />
          <DateField label={late ? "Payment date" : "Date of reversal / payment"} value={to} onChange={setTo} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Days of delay" value={days.toLocaleString("en-IN")} />
            <Stat label="Rate (p.a.)" value={pct(info.rate, 0)} />
            <Stat primary label="Interest payable" value={inr(Math.round(interest))} />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Stat label="Tax / ITC amount" value={inr(amount)} />
            <Stat label="Total payable" value={inr(Math.round(amount + interest))} />
          </div>
          <Workings
            lines={[
              `Period: day after ${fmtDate(from)} to ${fmtDate(to)} = ${days} days`,
              `Interest = ${inr(amount)} × ${info.rate}% × ${days} / 365 = ${inr(interest, 2)}`,
              `Rounded to ${inr(Math.round(interest))}`,
            ]}
          />
          <Note>
            {late
              ? "Under the proviso to s.50(1), interest on tax paid late is charged only on the net tax paid through the electronic cash ledger, not on the part set off from ITC (except tax paid after a notice under s.73/74). "
              : "Interest under s.50(3) applies only where ITC wrongly availed is also utilised; per Rule 88B it runs from the date of utilisation (when the credit ledger balance falls below the wrong ITC) until reversal or payment. Notification 9/2022-CT fixes the rate at 18% from 1 July 2017, although the Act allows up to 24%. "}
            Interest is counted from the day after the due date up to the date of payment, on a simple-interest basis
            over 365 days. Pay through the electronic cash ledger along with the tax.
          </Note>
        </>
      }
    />
  );
}
