"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { num, safeDiv } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Workings } from "./parts";

export default function BreakEven() {
  const [fixed, setFixed] = useState(1200000);
  const [price, setPrice] = useState(25000);
  const [variable, setVariable] = useState(19000);
  const [target, setTarget] = useState(600000);
  const [expected, setExpected] = useState(7500000);

  const contribution = price - variable;
  const ok = contribution > 0 && price > 0;
  const pv = safeDiv(contribution, price) * 100;
  const beUnits = ok ? fixed / contribution : 0;
  const beSales = ok ? (fixed * price) / contribution : 0;
  const targetUnits = ok ? (fixed + target) / contribution : 0;
  const mos = expected - beSales;
  const mosPct = safeDiv(mos, expected) * 100;
  const units = (n: number) => num(Math.ceil(n), 0);

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Fixed costs for the period (₹)" value={fixed} onChange={setFixed} />
          <NumberField label="Selling price per unit (₹)" value={price} onChange={setPrice} />
          <NumberField label="Variable cost per unit (₹)" value={variable} onChange={setVariable} />
          <NumberField label="Target profit (optional, ₹)" value={target} onChange={setTarget} />
          <NumberField label="Expected sales (₹)" value={expected} onChange={setExpected} />
        </>
      }
      results={
        ok ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <Stat primary label="Break-even units" value={units(beUnits)} />
              <Stat label="Break-even sales" value={inr(beSales)} />
              <Stat label="Contribution per unit · P/V ratio" value={`${inr(contribution)} · ${pct(pv)}`} />
              <Stat label="Units for target profit" value={units(targetUnits)} />
            </div>
            <div className="mt-3 grid gap-3">
              <Stat label="Margin of safety" value={`${inr(mos)} · ${pct(mosPct)}`} />
            </div>
            <Workings
              lines={[
                `Contribution = ${inr(price)} − ${inr(variable)} = ${inr(contribution)}`,
                `P/V ratio = ${inr(contribution)} ÷ ${inr(price)} = ${pct(pv)}`,
                `Break-even units = ${inr(fixed)} ÷ ${inr(contribution)} = ${num(beUnits)}`,
                `Target units = (${inr(fixed)} + ${inr(target)}) ÷ ${inr(contribution)} = ${num(targetUnits)}`,
                `Margin of safety = ${inr(expected)} − ${inr(beSales)} = ${inr(mos)}`,
              ]}
            />
            <Note>Unit counts are rounded up to whole units. A negative margin of safety means expected sales are below break-even.</Note>
          </>
        ) : (
          <Note>Selling price must be higher than the variable cost per unit — otherwise every sale adds to the loss and there is no break-even point.</Note>
        )
      }
    />
  );
}
