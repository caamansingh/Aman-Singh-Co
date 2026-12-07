"use client";

import { useState } from "react";
import { grams, inr, pct } from "@/lib/tax";
import { safeDiv } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Table, Workings } from "./parts";

type Line = { label: string; gross: number; purity: number };

const RECEIPTS: Line[] = [
  { label: "Pure gold received", gross: 500, purity: 99.5 },
  { label: "Alloyed metal received", gross: 1200, purity: 75 },
  { label: "Returns from karigars / other departments", gross: 150, purity: 75 },
];

const OUTFLOWS: Line[] = [
  { label: "Finished goods transferred", gross: 1450, purity: 75 },
  { label: "Transfers to other departments", gross: 300, purity: 75 },
];

const fineOf = (l: Line) => (l.gross * l.purity) / 100;

function LineInputs({ line, onChange }: { line: Line; onChange: (l: Line) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <NumberField label={`${line.label} — gross`} value={line.gross} onChange={(v) => onChange({ ...line, gross: v })} suffix="g" />
      <NumberField label="Purity" value={line.purity} onChange={(v) => onChange({ ...line, purity: v })} suffix="%" />
    </div>
  );
}

export default function GoldReconciliation() {
  const [opening, setOpening] = useState(250);
  const [receipts, setReceipts] = useState<Line[]>(RECEIPTS);
  const [outflows, setOutflows] = useState<Line[]>(OUTFLOWS);
  const [scrap, setScrap] = useState<Line>({ label: "Scrap / dust recovered and sent out", gross: 40, purity: 70 });
  const [closing, setClosing] = useState<Line>({ label: "Closing physical stock", gross: 555, purity: 75 });
  const [rate, setRate] = useState(7800);

  const setAt = (set: typeof setReceipts, i: number) => (l: Line) =>
    set((prev) => prev.map((x, j) => (j === i ? l : x)));

  const inFine = receipts.reduce((s, l) => s + fineOf(l), 0);
  const outFine = outflows.reduce((s, l) => s + fineOf(l), 0);
  const scrapFine = fineOf(scrap);
  const books = opening + inFine - outFine - scrapFine;
  const physical = fineOf(closing);
  const diff = physical - books;
  const available = opening + inFine;
  const diffPct = safeDiv(diff, available) * 100;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Opening balance (fine gold)" value={opening} onChange={setOpening} suffix="g" />
          <p className="text-xs font-medium tracking-[0.14em] text-ink uppercase">Receipts in</p>
          {receipts.map((l, i) => (
            <LineInputs key={l.label} line={l} onChange={setAt(setReceipts, i)} />
          ))}
          <p className="text-xs font-medium tracking-[0.14em] text-ink uppercase">Transfers out</p>
          {outflows.map((l, i) => (
            <LineInputs key={l.label} line={l} onChange={setAt(setOutflows, i)} />
          ))}
          <LineInputs line={scrap} onChange={setScrap} />
          <p className="text-xs font-medium tracking-[0.14em] text-ink uppercase">Closing</p>
          <LineInputs line={closing} onChange={setClosing} />
          <NumberField label="24K gold rate per gram (₹)" value={rate} onChange={setRate} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat
              primary
              label={diff < 0 ? "Unexplained loss (fine)" : "Unexplained gain (fine)"}
              value={`${grams(Math.abs(diff))} · ${pct(Math.abs(diffPct), 3)}`}
            />
            <Stat label="Value of difference" value={inr(Math.abs(diff) * rate)} />
            <Stat label="Closing per books (fine)" value={grams(books)} />
            <Stat label="Closing physical (fine)" value={grams(physical)} />
          </div>
          <Table
            head={["Particulars", "Gross", "Purity", "Fine gold"]}
            rows={[
              ["Opening balance", "—", "—", grams(opening)],
              ...receipts.map((l) => [`Add: ${l.label}`, grams(l.gross), pct(l.purity), grams(fineOf(l))]),
              ...outflows.map((l) => [`Less: ${l.label}`, grams(l.gross), pct(l.purity), grams(fineOf(l))]),
              [`Less: ${scrap.label}`, grams(scrap.gross), pct(scrap.purity), grams(scrapFine)],
              ["Closing per books", "", "", grams(books)],
              ["Closing physical stock", grams(closing.gross), pct(closing.purity), grams(physical)],
              [diff < 0 ? "Unexplained loss" : "Unexplained gain", "", "", grams(Math.abs(diff))],
            ]}
          />
          <Workings
            lines={[
              `Books = ${grams(opening)} + ${grams(inFine)} − ${grams(outFine)} − ${grams(scrapFine)} = ${grams(books)}`,
              `Difference = physical ${grams(physical)} − books ${grams(books)} = ${grams(diff)}`,
              `% = difference ÷ (opening + receipts ${grams(available)})`,
            ]}
          />
          <Note>
            Everything is reconciled in fine gold. Scrap recovered and sent out (to refinery or melting) is treated as
            an accounted outflow at its assayed purity. The % is on gold available (opening + receipts); compare it
            with your allowed process-loss norm before treating it as unexplained.
          </Note>
        </>
      }
    />
  );
}
