"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { GST_RATES, safe, splitTax } from "@/lib/gst-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings } from "./parts";

export default function GstAmount() {
  const [taxable, setTaxable] = useState(100000);
  const [rate, setRate] = useState("3");
  const [supply, setSupply] = useState<"intra" | "inter">("intra");

  const value = safe(taxable);
  const r = Number(rate);
  const gst = (value * r) / 100;
  const total = value + gst;
  const inter = supply === "inter";
  const split = splitTax(gst, inter);

  const rows: (string | number)[][] = inter
    ? [[`IGST @ ${r}%`, inr(split.igst, 2)]]
    : [
        [`CGST @ ${r / 2}%`, inr(split.cgst, 2)],
        [`SGST / UTGST @ ${r / 2}%`, inr(split.sgst, 2)],
      ];

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Taxable value (₹)" value={taxable} onChange={setTaxable} />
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
            <Stat label="Taxable value" value={inr(value, 2)} />
            <Stat label="Total GST" value={inr(gst, 2)} />
            <Stat primary label="Invoice value" value={inr(total, 2)} />
          </div>
          <Table
            head={["Tax head", "Amount"]}
            rows={[...rows, ["Total GST", inr(gst, 2)], ["Invoice value", inr(total, 2)]]}
          />
          <Workings
            lines={[
              `GST = ${inr(value, 2)} × ${r}% = ${inr(gst, 2)}`,
              inter
                ? `IGST = ${inr(gst, 2)} (inter-state supply)`
                : `CGST = SGST = ${inr(gst, 2)} ÷ 2 = ${inr(gst / 2, 2)}`,
              `Invoice value = ${inr(value, 2)} + ${inr(gst, 2)} = ${inr(total, 2)}`,
            ]}
          />
          <Note>
            Standard GST rates were rationalised to 5%, 18% and 40% from 22 September 2025. The 12% and 28% rates are
            kept for supplies made before that date. Gold, silver and jewellery remain at 3%, cut and polished
            diamonds at 0.25% and rough diamonds at 1.5%. Making charges billed by a jeweller on its own supply of
            jewellery form part of the taxable value.
          </Note>
        </>
      }
    />
  );
}
