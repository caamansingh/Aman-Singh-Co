"use client";

import { useState } from "react";
import { grams, inr, pct } from "@/lib/tax";
import { safeDiv } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Table, Workings } from "./parts";

export default function JewelleryCost() {
  const [gross, setGross] = useState(500);
  const [purity, setPurity] = useState(75);
  const [rate, setRate] = useState(7800);
  const [wastage, setWastage] = useState(3);
  const [labour, setLabour] = useState(450);
  const [stones, setStones] = useState(850000);
  const [findings, setFindings] = useState(12000);
  const [overheads, setOverheads] = useState(40000);
  const [finished, setFinished] = useState(495);

  const fine = (gross * purity) / 100;
  const metal = fine * rate;
  const wastageG = (gross * wastage) / 100;
  const wastageFine = (wastageG * purity) / 100;
  const wastageCost = wastageFine * rate;
  const labourCost = gross * labour;
  const total = metal + wastageCost + labourCost + stones + findings + overheads;
  const perGram = safeDiv(total, finished);

  const parts: [string, number][] = [
    ["Gold (fine content)", metal],
    ["Process wastage", wastageCost],
    ["Labour / karigar", labourCost],
    ["Stones / diamonds", stones],
    ["Findings / alloy", findings],
    ["Overheads", overheads],
  ];

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Gross gold issued" value={gross} onChange={setGross} suffix="g" />
          <NumberField label="Purity of metal" value={purity} onChange={setPurity} suffix="%" />
          <NumberField label="24K gold rate per gram (₹)" value={rate} onChange={setRate} />
          <NumberField label="Process wastage" value={wastage} onChange={setWastage} suffix="%" />
          <NumberField label="Labour / karigar cost per gram (₹)" value={labour} onChange={setLabour} />
          <NumberField label="Stone / diamond cost (₹)" value={stones} onChange={setStones} />
          <NumberField label="Finding / alloy cost (₹)" value={findings} onChange={setFindings} />
          <NumberField label="Overheads for the batch (₹)" value={overheads} onChange={setOverheads} />
          <NumberField label="Finished weight of batch" value={finished} onChange={setFinished} suffix="g" />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Total batch cost" value={inr(total)} />
            <Stat label="Cost per gram finished" value={inr(perGram, 2)} />
            <Stat label="Fine gold in batch" value={grams(fine)} />
          </div>
          <Table
            head={["Cost element", "Amount", "Share"]}
            rows={[
              ...parts.map(([k, v]) => [k, inr(v), pct(safeDiv(v, total) * 100)]),
              ["Total", inr(total), pct(total ? 100 : 0)],
            ]}
          />
          <Workings
            lines={[
              `Fine gold = ${grams(gross)} × ${purity}% = ${grams(fine)}`,
              `Gold cost = ${grams(fine)} × ${inr(rate)} = ${inr(metal)}`,
              `Wastage = ${grams(gross)} × ${wastage}% = ${grams(wastageG)} (fine ${grams(wastageFine)}) = ${inr(wastageCost)}`,
              `Labour = ${grams(gross)} × ${inr(labour)} = ${inr(labourCost)}`,
              `Cost per gram = ${inr(total)} ÷ ${grams(finished)} = ${inr(perGram, 2)}`,
            ]}
          />
          <Note>
            Wastage is valued at fine-gold content and the 24K rate; labour is charged on gross gold issued. Finished
            weight should be the weight of goods received from the run, on the same basis you price per gram.
          </Note>
        </>
      }
    />
  );
}
