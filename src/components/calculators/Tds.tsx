"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { pos, YES_NO } from "@/lib/tax-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table } from "./parts";

type Basis = "single" | "aggregate" | "month" | "contract" | "excess";

type Section = {
  value: string;
  label: string;
  section: string;
  rate: number;
  threshold: number;
  basis: Basis;
  /** Threshold met when the amount equals it (e.g. 192A: no TDS only if below ₹50,000). */
  atLeast?: boolean;
  /** Rate u/s 206AA when PAN is not furnished; default is the higher of the section rate and 20%. */
  noPanRate?: number;
};

const SECTIONS: Section[] = [
  { value: "192A", section: "192A", label: "192A - EPF accumulated balance withdrawal", rate: 0.1, threshold: 50000, basis: "single", atLeast: true },
  { value: "193", section: "193", label: "193 - Interest on securities", rate: 0.1, threshold: 10000, basis: "aggregate" },
  { value: "194", section: "194", label: "194 - Dividend", rate: 0.1, threshold: 10000, basis: "aggregate" },
  { value: "194A-bank", section: "194A", label: "194A - Interest from bank / co-op bank / post office", rate: 0.1, threshold: 50000, basis: "aggregate" },
  { value: "194A-senior", section: "194A", label: "194A - Interest from bank etc. to a senior citizen", rate: 0.1, threshold: 100000, basis: "aggregate" },
  { value: "194A-other", section: "194A", label: "194A - Interest from others", rate: 0.1, threshold: 10000, basis: "aggregate" },
  { value: "194B", section: "194B", label: "194B - Lottery, crossword puzzle, game winnings", rate: 0.3, threshold: 10000, basis: "single", noPanRate: 0.3 },
  { value: "194C-ind", section: "194C", label: "194C - Contractor: individual / HUF (1%)", rate: 0.01, threshold: 30000, basis: "contract" },
  { value: "194C-oth", section: "194C", label: "194C - Contractor: others (2%)", rate: 0.02, threshold: 30000, basis: "contract" },
  { value: "194D", section: "194D", label: "194D - Insurance commission (other than company)", rate: 0.02, threshold: 20000, basis: "aggregate" },
  { value: "194D-co", section: "194D", label: "194D - Insurance commission (company)", rate: 0.1, threshold: 20000, basis: "aggregate" },
  { value: "194H", section: "194H", label: "194H - Commission or brokerage", rate: 0.02, threshold: 20000, basis: "aggregate" },
  { value: "194I-pm", section: "194I", label: "194I - Rent: plant, machinery, equipment (2%)", rate: 0.02, threshold: 50000, basis: "month" },
  { value: "194I-lb", section: "194I", label: "194I - Rent: land, building, furniture (10%)", rate: 0.1, threshold: 50000, basis: "month" },
  { value: "194J-prof", section: "194J", label: "194J - Fees for professional services (10%)", rate: 0.1, threshold: 50000, basis: "aggregate" },
  { value: "194J-tech", section: "194J", label: "194J - Fees for technical services (2%)", rate: 0.02, threshold: 50000, basis: "aggregate" },
  { value: "194Q", section: "194Q", label: "194Q - Purchase of goods", rate: 0.001, threshold: 5000000, basis: "excess", noPanRate: 0.05 },
  { value: "194R", section: "194R", label: "194R - Benefit or perquisite of business", rate: 0.1, threshold: 20000, basis: "aggregate" },
  { value: "194T", section: "194T", label: "194T - Partner's salary, remuneration, interest, commission", rate: 0.1, threshold: 20000, basis: "aggregate" },
];

const CONTRACT_AGGREGATE = 100000;

const AMOUNT_LABEL: Record<Basis, string> = {
  single: "Amount of the payment (₹)",
  aggregate: "Total paid / credited to the payee in the year (₹)",
  month: "Rent for the month (₹)",
  contract: "This payment (₹)",
  excess: "Purchases from the seller in the year (₹)",
};

export default function Tds() {
  const [code, setCode] = useState("194J-prof");
  const [amount, setAmount] = useState(120000);
  const [yearTotal, setYearTotal] = useState(120000);
  const [pan, setPan] = useState<"yes" | "no">("yes");

  const s = SECTIONS.find((x) => x.value === code) ?? SECTIONS[0];
  const amt = pos(amount);
  const agg = Math.max(pos(yearTotal), amt);

  let crossed = false;
  let base = 0;
  let thresholdText = `${inr(s.threshold)}`;
  switch (s.basis) {
    case "single":
    case "month":
    case "aggregate":
      crossed = s.atLeast ? amt >= s.threshold : amt > s.threshold;
      base = crossed ? amt : 0;
      thresholdText =
        s.basis === "month" ? `${inr(s.threshold)} a month` : s.basis === "single" ? `${inr(s.threshold)} per payment` : `${inr(s.threshold)} in the year`;
      break;
    case "contract":
      if (agg > CONTRACT_AGGREGATE) {
        crossed = true;
        base = agg;
      } else if (amt > s.threshold) {
        crossed = true;
        base = amt;
      }
      thresholdText = `${inr(s.threshold)} single / ${inr(CONTRACT_AGGREGATE)} in the year`;
      break;
    case "excess":
      crossed = amt > s.threshold;
      base = crossed ? amt - s.threshold : 0;
      thresholdText = `${inr(s.threshold)} in the year (TDS on the excess)`;
      break;
  }

  const rate = pan === "yes" ? s.rate : (s.noPanRate ?? Math.max(s.rate, 0.2));
  const tds = Math.round(base * rate);
  const ratePct = rate * 100;

  return (
    <Layout
      inputs={
        <>
          <SelectField label="Section / nature of payment" value={code} onChange={setCode} options={SECTIONS} />
          <NumberField label={AMOUNT_LABEL[s.basis]} value={amount} onChange={setAmount} step="1000" />
          {s.basis === "contract" && (
            <NumberField
              label="Total paid to the contractor in the year, incl. this payment (₹)"
              value={yearTotal}
              onChange={setYearTotal}
              step="1000"
            />
          )}
          <SelectField label="Payee has furnished PAN?" value={pan} onChange={setPan} options={YES_NO} />
        </>
      }
      results={
        <>
          <p className="mb-4 text-xs tracking-[0.16em] text-muted uppercase">Section {s.section} · FY 2025-26 thresholds</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Threshold crossed?" value={crossed ? "Yes" : "No"} />
            <Stat label="TDS rate" value={pct(ratePct, ratePct < 1 ? 1 : 0)} />
            <Stat primary label="TDS to deduct" value={inr(tds)} />
          </div>
          <Table
            head={["", "Value"]}
            rows={[
              ["Threshold", thresholdText],
              ["Amount subject to TDS", inr(base)],
              ["Rate applied", `${pct(ratePct, ratePct < 1 ? 1 : 0)}${pan === "no" ? " (no PAN, s. 206AA)" : ""}`],
              ["TDS", inr(tds)],
              ["Payment less TDS", inr(Math.max(0, amt - tds))],
            ]}
          />
          <Note>
            Thresholds as revised by the Finance Act, 2025 (from 1 Apr 2025). Where the threshold is an annual aggregate, TDS
            is worked out on the full amount, assuming nothing was deducted earlier in the year. Without PAN, s. 206AA applies
            the higher of the section rate and 20% (5% for 194Q). 194Q applies only if the buyer&apos;s turnover exceeded
            ₹10 crore in the previous year. No surcharge or cess on TDS for residents. Section 206AB (non-filers) was
            omitted from 1 Apr 2025. Under the Income-tax Act, 2025 these sections are renumbered from tax year 2026-27.
          </Note>
        </>
      }
    />
  );
}
