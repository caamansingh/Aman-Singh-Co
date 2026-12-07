"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { daysLate, fmtDate, safe } from "@/lib/gst-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings } from "./parts";

type Return = "3b" | "1" | "9";

const RETURNS: { value: Return; label: string }[] = [
  { value: "3b", label: "GSTR-3B (monthly / quarterly)" },
  { value: "1", label: "GSTR-1 (monthly / quarterly)" },
  { value: "9", label: "GSTR-9 (annual return)" },
];

function DateField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input type="date" className="field" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

const CRORE = 10000000;

/** Per-day fee and maximum fee (both CGST + SGST combined). */
function feeRule(ret: Return, nil: boolean, turnoverCr: number) {
  if (ret === "9") {
    const t = turnoverCr * CRORE;
    if (turnoverCr <= 5) return { perDay: 50, cap: t * 0.0004, capText: "0.04% of turnover", slab: "Turnover up to ₹5 crore" };
    if (turnoverCr <= 20) return { perDay: 100, cap: t * 0.0004, capText: "0.04% of turnover", slab: "Turnover ₹5-20 crore" };
    return { perDay: 200, cap: t * 0.005, capText: "0.5% of turnover", slab: "Turnover above ₹20 crore" };
  }
  if (nil) return { perDay: 20, cap: 500, capText: "₹500 (nil return)", slab: "Nil return" };
  if (turnoverCr <= 1.5) return { perDay: 50, cap: 2000, capText: "₹2,000", slab: "Turnover up to ₹1.5 crore" };
  if (turnoverCr <= 5) return { perDay: 50, cap: 5000, capText: "₹5,000", slab: "Turnover ₹1.5-5 crore" };
  return { perDay: 50, cap: 10000, capText: "₹10,000", slab: "Turnover above ₹5 crore" };
}

export default function GstLateFee() {
  const [ret, setRet] = useState<Return>("3b");
  const [due, setDue] = useState("2026-10-20");
  const [filed, setFiled] = useState("2026-11-15");
  const [nil, setNil] = useState<"no" | "yes">("no");
  const [turnover, setTurnover] = useState(3);

  const turnoverCr = safe(turnover);
  const isNil = ret !== "9" && nil === "yes";
  const rule = feeRule(ret, isNil, turnoverCr);
  const days = daysLate(due, filed);
  const uncapped = days * rule.perDay;
  const fee = Math.round(Math.min(uncapped, rule.cap));
  const capped = uncapped > rule.cap;

  return (
    <Layout
      inputs={
        <>
          <SelectField label="Return" value={ret} onChange={setRet} options={RETURNS} />
          <DateField label="Due date" value={due} onChange={setDue} />
          <DateField label="Filing date" value={filed} onChange={setFiled} />
          {ret !== "9" && (
            <SelectField
              label="Nil return?"
              value={nil}
              onChange={setNil}
              options={[
                { value: "no", label: "No" },
                { value: "yes", label: "Yes - no outward supplies / tax liability" },
              ]}
            />
          )}
          <NumberField
            label={ret === "9" ? "Turnover in the state for the year" : "Aggregate turnover in the preceding year"}
            value={turnover}
            onChange={setTurnover}
            suffix="₹ cr"
          />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Days late" value={days.toLocaleString("en-IN")} />
            <Stat label="Maximum fee" value={inr(rule.cap)} />
            <Stat primary label="Late fee payable" value={inr(fee)} />
          </div>
          <Table
            head={["Head", "Per day", "Late fee"]}
            rows={[
              ["CGST", inr(rule.perDay / 2), inr(fee / 2)],
              ["SGST / UTGST", inr(rule.perDay / 2), inr(fee / 2)],
              ["Total", inr(rule.perDay), inr(fee)],
            ]}
          />
          <Workings
            lines={[
              `Delay: ${fmtDate(due)} to ${fmtDate(filed)} = ${days} days`,
              `Slab: ${rule.slab} → ${inr(rule.perDay)} per day, capped at ${rule.capText}`,
              `${days} × ${inr(rule.perDay)} = ${inr(uncapped)}${capped ? ` → capped at ${inr(rule.cap)}` : ""}`,
            ]}
          />
          <Note>
            {ret === "9"
              ? "GSTR-9 late fee per Notification 07/2023-CT: ₹50/day (turnover up to ₹5 crore), ₹100/day (₹5-20 crore), each capped at 0.04% of turnover in the state, and ₹200/day capped at 0.5% above ₹20 crore - shared equally between CGST and SGST. "
              : "GSTR-3B and GSTR-1 late fee per Notifications 19/2021 and 20/2021-CT: ₹50/day (₹25 CGST + ₹25 SGST), or ₹20/day for nil returns, capped by aggregate turnover of the preceding year. "}
            Late fee is paid in cash and cannot be set off against ITC. Amnesty notifications for specific periods may reduce the fee - check before
            paying.
          </Note>
        </>
      }
    />
  );
}
