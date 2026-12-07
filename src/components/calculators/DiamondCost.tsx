"use client";

import { useState } from "react";
import { grams, inr, pct } from "@/lib/tax";
import { KARATS, karatPurity, num, safeDiv, type Karat } from "@/lib/calc-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings } from "./parts";

export default function DiamondCost() {
  const [weight, setWeight] = useState(6.5);
  const [karat, setKarat] = useState<Karat>("18");
  const [custom, setCustom] = useState(76);
  const [rate, setRate] = useState(7800);
  const [wastage, setWastage] = useState(4);
  const [ct1, setCt1] = useState(0.5);
  const [rate1, setRate1] = useState(65000);
  const [ct2, setCt2] = useState(0.25);
  const [rate2, setRate2] = useState(35000);
  const [colour, setColour] = useState(2500);
  const [labour, setLabour] = useState(600);
  const [stoneCount, setStoneCount] = useState(42);
  const [setting, setSetting] = useState(25);
  const [cert, setCert] = useState(1500);

  const purity = karatPurity(karat, custom);
  const fine = (weight * purity) / 100;
  const goldCost = fine * rate;
  const wastageFine = (fine * wastage) / 100;
  const wastageCost = wastageFine * rate;
  const dia1 = ct1 * rate1;
  const dia2 = ct2 * rate2;
  const labourCost = weight * labour;
  const settingCost = stoneCount * setting;
  const total = goldCost + wastageCost + dia1 + dia2 + colour + labourCost + settingCost + cert;

  const parts: [string, number][] = [
    ["Gold", goldCost],
    ["Gold wastage", wastageCost],
    ["Diamonds — lot 1", dia1],
    ["Diamonds — lot 2", dia2],
    ["Colour stones", colour],
    ["Labour", labourCost],
    ["Setting", settingCost],
    ["Certification", cert],
  ];

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Gold net weight" value={weight} onChange={setWeight} suffix="g" />
          <SelectField label="Karat / purity" value={karat} onChange={setKarat} options={KARATS} />
          {karat === "custom" && <NumberField label="Custom purity" value={custom} onChange={setCustom} suffix="%" />}
          <NumberField label="24K gold rate per gram (₹)" value={rate} onChange={setRate} />
          <NumberField label="Gold wastage" value={wastage} onChange={setWastage} suffix="%" />
          <div className="grid grid-cols-2 gap-3">
            <NumberField label="Diamond lot 1 weight" value={ct1} onChange={setCt1} suffix="ct" />
            <NumberField label="Lot 1 rate per carat (₹)" value={rate1} onChange={setRate1} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <NumberField label="Diamond lot 2 weight" value={ct2} onChange={setCt2} suffix="ct" />
            <NumberField label="Lot 2 rate per carat (₹)" value={rate2} onChange={setRate2} />
          </div>
          <NumberField label="Colour stones value (₹)" value={colour} onChange={setColour} />
          <NumberField label="Labour per gram (₹)" value={labour} onChange={setLabour} />
          <div className="grid grid-cols-2 gap-3">
            <NumberField label="Number of stones set" value={stoneCount} onChange={setStoneCount} step="1" />
            <NumberField label="Setting charge per stone (₹)" value={setting} onChange={setSetting} />
          </div>
          <NumberField label="Certification (₹)" value={cert} onChange={setCert} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Total cost of piece" value={inr(total)} />
            <Stat label="Diamond weight" value={`${num(ct1 + ct2, 3)} ct`} />
            <Stat label="Diamond share of cost" value={pct(safeDiv(dia1 + dia2, total) * 100)} />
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
              `Fine gold = ${grams(weight)} × ${purity}% = ${grams(fine)} → ${inr(goldCost)}`,
              `Wastage = ${grams(fine)} × ${wastage}% = ${grams(wastageFine)} → ${inr(wastageCost)}`,
              `Diamonds = ${num(ct1, 3)} ct × ${inr(rate1)} + ${num(ct2, 3)} ct × ${inr(rate2)} = ${inr(dia1 + dia2)}`,
              `Labour = ${grams(weight)} × ${inr(labour)} = ${inr(labourCost)}`,
              `Setting = ${stoneCount} stones × ${inr(setting)} = ${inr(settingCost)}`,
            ]}
          />
          <Note>
            Wastage is applied to the fine gold in the net weight and valued at the 24K rate. Net weight excludes
            diamonds and stones. Costs are before GST.
          </Note>
        </>
      }
    />
  );
}
