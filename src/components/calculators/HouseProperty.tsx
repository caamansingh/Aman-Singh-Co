"use client";

import { useState } from "react";
import { inr, type Regime } from "@/lib/tax";
import { pos, REGIME_OPTIONS } from "@/lib/tax-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table } from "./parts";

type Use = "let-out" | "self-occupied";

const SOP_INTEREST_CAP = 200000;
const SETOFF_CAP = 200000;

export default function HouseProperty() {
  const [use, setUse] = useState<Use>("let-out");
  const [regime, setRegime] = useState<Regime>("old");
  const [gav, setGav] = useState(360000);
  const [municipal, setMunicipal] = useState(12000);
  const [interest, setInterest] = useState(450000);

  const letOut = use === "let-out";
  const grossValue = letOut ? pos(gav) : 0;
  const tax = letOut ? Math.min(pos(municipal), grossValue) : 0;
  const nav = grossValue - tax;
  const std = nav * 0.3;
  const interestAllowed = letOut ? pos(interest) : regime === "old" ? Math.min(pos(interest), SOP_INTEREST_CAP) : 0;
  const income = nav - std - interestAllowed;

  const loss = Math.max(0, -income);
  const setOff = regime === "old" ? Math.min(loss, SETOFF_CAP) : 0;
  const notSetOff = loss - setOff;

  return (
    <Layout
      inputs={
        <>
          <SelectField
            label="Property use"
            value={use}
            onChange={setUse}
            options={[
              { value: "let-out", label: "Let out" },
              { value: "self-occupied", label: "Self-occupied" },
            ]}
          />
          <SelectField label="Tax regime" value={regime} onChange={setRegime} options={REGIME_OPTIONS} />
          {letOut && (
            <>
              <NumberField label="Gross annual value / annual rent (₹)" value={gav} onChange={setGav} step="1000" />
              <NumberField label="Municipal taxes paid in the year (₹)" value={municipal} onChange={setMunicipal} step="500" />
            </>
          )}
          <NumberField label="Interest on housing loan for the year (₹)" value={interest} onChange={setInterest} step="1000" />
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">
            {letOut ? "Let-out property" : "Self-occupied property"} · {regime === "new" ? "New regime" : "Old regime"}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label={income < 0 ? "Loss from house property" : "Income from house property"} value={inr(income)} />
            <Stat label="Set off against other heads" value={inr(setOff)} />
            <Stat label="Loss not set off" value={inr(notSetOff)} />
          </div>
          <Table
            head={["", "Amount"]}
            rows={[
              ["Gross annual value", inr(grossValue)],
              ["Less: municipal taxes paid", inr(tax)],
              ["Net annual value", inr(nav)],
              ["Less: standard deduction at 30% (s. 22(1)(a), earlier 24(a))", inr(std)],
              ["Less: interest (s. 22(1)(b), earlier 24(b))", inr(interestAllowed)],
              ["Income / (loss) from house property", inr(income)],
            ]}
          />
          <Note>
            Self-occupied: annual value is nil; interest is deductible up to ₹2 lakh in the old regime only (₹30,000 if the
            loan was not for acquisition or construction, or the property was not completed within five years) and nothing in
            the new regime. Let-out: interest is allowed in full under both regimes. In the old regime a loss is set off
            against other heads up to ₹2 lakh a year and the balance is carried forward for eight years; in the new regime it
            cannot be set off against other heads. Pre-construction interest (one-fifth over five years) should be included
            in the interest figure.
          </Note>
        </>
      }
    />
  );
}
