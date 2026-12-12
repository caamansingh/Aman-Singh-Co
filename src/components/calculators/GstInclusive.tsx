"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { GST_RATES, safe } from "@/lib/gst-extra";
import { Layout, NumberField, SelectField, Stat, Workings } from "./parts";

export default function GstInclusive() {
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState("3");
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [supply, setSupply] = useState<"intra" | "inter">("intra");

  const r = Number(rate);
  const value = safe(amount);
  const taxable = mode === "exclusive" ? value : (value * 100) / (100 + r);
  const gst = (taxable * r) / 100;
  const total = taxable + gst;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Amount (₹)" value={amount} onChange={setAmount} />
          <SelectField
            label="Amount entered is"
            value={mode}
            onChange={setMode}
            options={[
              { value: "exclusive", label: "Exclusive of GST (add GST)" },
              { value: "inclusive", label: "Inclusive of GST (extract GST)" },
            ]}
          />
          <SelectField label="GST rate" value={rate} onChange={setRate} options={GST_RATES} />
          <SelectField
            label="Supply"
            value={supply}
            onChange={setSupply}
            options={[
              { value: "intra", label: "Within the state (CGST + SGST)" },
              { value: "inter", label: "Inter-state (IGST)" },
            ]}
          />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Taxable value" value={inr(taxable, 2)} />
            <Stat label="Total GST" value={inr(gst, 2)} />
            <Stat primary label="Invoice value" value={inr(total, 2)} />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {supply === "intra" ? (
              <>
                <Stat label={`CGST @ ${r / 2}%`} value={inr(gst / 2, 2)} />
                <Stat label={`SGST @ ${r / 2}%`} value={inr(gst / 2, 2)} />
              </>
            ) : (
              <Stat label={`IGST @ ${r}%`} value={inr(gst, 2)} />
            )}
          </div>
          <Workings
            lines={
              mode === "exclusive"
                ? [`GST = ${inr(value)} × ${r}% = ${inr(gst, 2)}`, `Invoice value = ${inr(value)} + ${inr(gst, 2)}`]
                : [
                    `Taxable value = ${inr(value)} × 100 / (100 + ${r}) = ${inr(taxable, 2)}`,
                    `GST = ${inr(value)} − ${inr(taxable, 2)} = ${inr(gst, 2)}`,
                  ]
            }
          />
        </>
      }
    />
  );
}
