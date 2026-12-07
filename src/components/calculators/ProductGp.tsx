"use client";

import { useState } from "react";
import { grams, inr, pct } from "@/lib/tax";
import { safeDiv } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Table, Workings } from "./parts";

export default function ProductGp() {
  const [price, setPrice] = useState(185000);
  const [weight, setWeight] = useState(8);
  const [loss, setLoss] = useState(0.25);
  const [purity, setPurity] = useState(75);
  const [rate, setRate] = useState(7800);
  const [stones, setStones] = useState(85000);
  const [labour, setLabour] = useState(6000);
  const [other, setOther] = useState(3500);

  const metalG = weight + loss;
  const fine = (metalG * purity) / 100;
  const metal = fine * rate;
  const cost = metal + stones + labour + other;
  const gp = price - cost;
  const gpPct = safeDiv(gp, price) * 100;
  const markup = safeDiv(gp, cost) * 100;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Selling price, excluding GST (₹)" value={price} onChange={setPrice} />
          <NumberField label="Net metal weight" value={weight} onChange={setWeight} suffix="g" />
          <NumberField label="Actual metal loss for the piece" value={loss} onChange={setLoss} suffix="g" />
          <NumberField label="Purity of metal" value={purity} onChange={setPurity} suffix="%" />
          <NumberField label="24K gold rate per gram (₹)" value={rate} onChange={setRate} />
          <NumberField label="Diamond / stone cost (₹)" value={stones} onChange={setStones} />
          <NumberField label="Labour (₹)" value={labour} onChange={setLabour} />
          <NumberField label="Other direct costs (₹)" value={other} onChange={setOther} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Gross profit" value={inr(gp)} />
            <Stat label="GP % on sales" value={pct(gpPct)} />
            <Stat label="Markup on cost" value={pct(markup)} />
          </div>
          <Table
            head={["Item", "Amount", "% of price"]}
            rows={[
              ["Selling price (ex-GST)", inr(price), pct(price ? 100 : 0)],
              [`Metal (${grams(fine)} fine)`, inr(metal), pct(safeDiv(metal, price) * 100)],
              ["Diamonds / stones", inr(stones), pct(safeDiv(stones, price) * 100)],
              ["Labour", inr(labour), pct(safeDiv(labour, price) * 100)],
              ["Other direct costs", inr(other), pct(safeDiv(other, price) * 100)],
              ["Total direct cost", inr(cost), pct(safeDiv(cost, price) * 100)],
              ["Gross profit", inr(gp), pct(gpPct)],
            ]}
          />
          <Workings
            lines={[
              `Metal consumed = ${grams(weight)} + ${grams(loss)} loss = ${grams(metalG)}`,
              `Fine gold = ${grams(metalG)} × ${purity}% = ${grams(fine)} → ${inr(metal)}`,
              `GP = ${inr(price)} − ${inr(cost)} = ${inr(gp)}`,
              `GP % = GP ÷ price; markup % = GP ÷ cost`,
            ]}
          />
          <Note>
            Metal is valued at the current 24K rate (replacement cost). If you account at the cost of gold actually
            purchased, enter that rate instead.
          </Note>
        </>
      }
    />
  );
}
