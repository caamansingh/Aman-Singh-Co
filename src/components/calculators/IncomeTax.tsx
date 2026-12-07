"use client";

import { useState } from "react";
import { computeTax, inr, RULES, TAX_YEAR, TAX_YEARS, type Regime, type TaxYear } from "@/lib/tax";
import { pos } from "@/lib/tax-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table, YearField } from "./parts";

const HP_SETOFF_CAP = 200000;

export default function IncomeTax() {
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);
  const [salary, setSalary] = useState(1500000);
  const [hpType, setHpType] = useState<"income" | "loss">("income");
  const [hpAmount, setHpAmount] = useState(120000);
  const [otherSources, setOtherSources] = useState(60000);
  const [deductions, setDeductions] = useState(200000);

  const calc = (regime: Regime) => {
    const sal = pos(salary);
    const std = Math.min(RULES[year][regime].standardDeduction, sal);
    const hp = hpType === "income" ? pos(hpAmount) : -pos(hpAmount);
    // Old regime: house-property loss set off against other heads up to ₹2 lakh.
    // New regime: no set-off of house-property loss against other heads.
    const hpAllowed = hp >= 0 ? hp : regime === "old" ? -Math.min(-hp, HP_SETOFF_CAP) : 0;
    const gti = Math.max(0, sal - std + pos(otherSources) + hpAllowed);
    const r = computeTax(gti, regime, { year, deductions: regime === "old" ? pos(deductions) : 0, salaried: false });
    return { ...r, salary: sal, std, hp, hpAllowed, gti, carryForward: hp < 0 ? -hp + hpAllowed : 0 };
  };

  const n = calc("new");
  const o = calc("old");
  const better = n.total <= o.total ? "New regime" : "Old regime";
  const saving = Math.abs(n.total - o.total);
  const yearLabel = TAX_YEARS.find((y) => y.value === year)?.label ?? year;

  const row = (label: string, f: (r: ReturnType<typeof calc>) => number) => [label, inr(f(n)), inr(f(o))];

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={setYear} />
          <NumberField label="Gross salary (₹, annual)" value={salary} onChange={setSalary} step="10000" />
          <SelectField
            label="House property"
            value={hpType}
            onChange={setHpType}
            options={[
              { value: "income", label: "Income from house property" },
              { value: "loss", label: "Loss from house property" },
            ]}
          />
          <NumberField
            label={hpType === "income" ? "Income from house property (₹)" : "Loss from house property (₹)"}
            value={hpAmount}
            onChange={setHpAmount}
            step="1000"
          />
          <NumberField label="Income from other sources (₹)" value={otherSources} onChange={setOtherSources} step="1000" />
          <NumberField
            label="Chapter VI-A deductions (₹, old regime only)"
            value={deductions}
            onChange={setDeductions}
            step="1000"
          />
        </>
      }
      results={
        <>
          <p className="mb-4 text-xs tracking-[0.16em] text-muted uppercase">{yearLabel}</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="New regime" value={inr(n.total)} />
            <Stat label="Old regime" value={inr(o.total)} />
            <Stat primary label={`${better} saves`} value={inr(saving)} />
          </div>
          <Table
            head={["", "New regime", "Old regime"]}
            rows={[
              row("Gross salary", (r) => r.salary),
              row("Less: standard deduction", (r) => r.std),
              row("House property (as set off)", (r) => r.hpAllowed),
              row("Income from other sources", () => pos(otherSources)),
              row("Gross total income", (r) => r.gti),
              row("Less: Chapter VI-A deductions", (r) => r.deductions),
              row("Taxable income", (r) => r.taxable),
              row("Tax on slabs", (r) => r.slabTax),
              row("Rebate u/s 87A", (r) => r.rebate),
              row("Surcharge", (r) => r.surcharge),
              row("Health & education cess (4%)", (r) => r.cess),
              row("Total tax payable", (r) => r.total),
              row("House-property loss not set off", (r) => r.carryForward),
            ]}
          />
          <Note>
            For a resident individual below 60. A house-property loss is set off against other heads up to ₹2 lakh in the old
            regime; in the new regime it cannot be set off against other heads. Capital gains and other special-rate income
            are not included - use the capital gains calculator. Marginal relief on surcharge is not computed.
          </Note>
        </>
      }
    />
  );
}
