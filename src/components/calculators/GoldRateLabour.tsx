"use client";

import { useState } from "react";
import { grams, inr } from "@/lib/tax";
import { KARATS, karatPurity, type Karat } from "@/lib/calc-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings } from "./parts";

type MakingBasis = "per-gram" | "percent";

const BASIS: { value: MakingBasis; label: string }[] = [
  { value: "per-gram", label: "₹ per gram" },
  { value: "percent", label: "% of metal value" },
];

const GST = 3;

export default function GoldRateLabour() {
  const [weight, setWeight] = useState(10);
  const [karat, setKarat] = useState<Karat>("22");
  const [custom, setCustom] = useState(92);
  const [rate, setRate] = useState(7800);
  const [basis, setBasis] = useState<MakingBasis>("percent");
  const [making, setMaking] = useState(12);
  const [stones, setStones] = useState(0);
  const [hallmark, setHallmark] = useState(45);

  const purity = karatPurity(karat, custom);
  const fine = (weight * purity) / 100;
  const metal = fine * rate;
  const makingAmt = basis === "per-gram" ? weight * making : (metal * making) / 100;
  const taxable = metal + makingAmt + stones + hallmark;
  const gst = (taxable * GST) / 100;
  const price = taxable + gst;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Net weight" value={weight} onChange={setWeight} suffix="g" />
          <SelectField label="Karat / purity" value={karat} onChange={setKarat} options={KARATS} />
          {karat === "custom" && <NumberField label="Custom purity" value={custom} onChange={setCustom} suffix="%" />}
          <NumberField label="24K gold rate per gram (₹)" value={rate} onChange={setRate} />
          <SelectField label="Making charges basis" value={basis} onChange={setBasis} options={BASIS} />
          <NumberField
            label={basis === "per-gram" ? "Making charges per gram (₹)" : "Making charges"}
            value={making}
            onChange={setMaking}
            suffix={basis === "percent" ? "%" : undefined}
          />
          <NumberField label="Stone value (₹)" value={stones} onChange={setStones} />
          <NumberField label="Hallmarking charge (₹)" value={hallmark} onChange={setHallmark} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Final price" value={inr(price)} />
            <Stat label="Value before GST" value={inr(taxable)} />
            <Stat label="GST at 3%" value={inr(gst)} />
          </div>
          <Table
            head={["Component", "Amount"]}
            rows={[
              [`Gold (${grams(fine)} fine)`, inr(metal)],
              ["Making charges", inr(makingAmt)],
              ["Stones", inr(stones)],
              ["Hallmarking", inr(hallmark)],
              ["Taxable value", inr(taxable)],
              ["GST @ 3%", inr(gst)],
              ["Final price", inr(price)],
            ]}
          />
          <Workings
            lines={[
              `Fine gold = ${grams(weight)} × ${purity}% = ${grams(fine)}`,
              `Gold value = ${grams(fine)} × ${inr(rate)} = ${inr(metal)}`,
              basis === "per-gram"
                ? `Making = ${grams(weight)} × ${inr(making)} = ${inr(makingAmt)}`
                : `Making = ${inr(metal)} × ${making}% = ${inr(makingAmt)}`,
              `GST = ${inr(taxable)} × 3% = ${inr(gst)}`,
            ]}
          />
          <Note>
            Making charges billed along with the jewellery form part of the value of the jewellery and attract GST at
            3%. Making charged separately by a job worker on gold supplied by you is a job-work service taxed at 5%.
            Many retailers price on the board rate for the karat rather than the 24K rate × purity — adjust the rate if
            that is your practice.
          </Note>
        </>
      }
    />
  );
}
