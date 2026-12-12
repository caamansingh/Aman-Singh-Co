"use client";

import { useState } from "react";
import { computeTax, inr, TAX_YEAR, TAX_YEARS, type Regime, type TaxYear } from "@/lib/tax";
import { HRA_CITIES, hraAtHalfSalary, hraExemption, pos, type HraCity } from "@/lib/tax-extra";
import { sec } from "@/lib/sections";
import { Layout, Note, NumberField, SelectField, Stat, Table, YearField } from "./parts";

const PT_CAP = 2500;

export default function SalaryTax() {
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);
  const [basic, setBasic] = useState(900000);
  const [da, setDa] = useState(0);
  const [hra, setHra] = useState(360000);
  const [special, setSpecial] = useState(540000);
  const [otherAllow, setOtherAllow] = useState(0);
  const [pt, setPt] = useState(2400);
  const [rent, setRent] = useState(300000);
  const [city, setCity] = useState<HraCity>("metro");
  const [otherDed, setOtherDed] = useState(150000);

  const gross = pos(basic) + pos(da) + pos(hra) + pos(special) + pos(otherAllow);
  const half = hraAtHalfSalary(city, year);
  const h = hraExemption(basic, da, hra, rent, half);
  const ptAllowed = Math.min(pos(pt), PT_CAP);

  const calc = (regime: Regime) => {
    const hraEx = regime === "old" ? h.exempt : 0;
    const ptDed = regime === "old" ? ptAllowed : 0;
    const other = regime === "old" ? pos(otherDed) : 0;
    const r = computeTax(gross, regime, { year, deductions: hraEx + ptDed + other, salaried: true });
    return { ...r, hraEx, ptDed, other };
  };

  const n = calc("new");
  const o = calc("old");
  const better = n.total <= o.total ? "New regime" : "Old regime";
  const lower = Math.min(n.total, o.total);
  const yearLabel = TAX_YEARS.find((y) => y.value === year)?.label ?? year;

  const row = (label: string, f: (r: ReturnType<typeof calc>) => number) => [label, inr(f(n)), inr(f(o))];

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={setYear} />
          <NumberField label="Basic salary (₹, annual)" value={basic} onChange={setBasic} step="10000" />
          <NumberField label="Dearness allowance (₹, annual)" value={da} onChange={setDa} step="1000" />
          <NumberField label="HRA received (₹, annual)" value={hra} onChange={setHra} step="1000" />
          <NumberField label="Special allowance (₹, annual)" value={special} onChange={setSpecial} step="1000" />
          <NumberField label="Other taxable allowances (₹, annual)" value={otherAllow} onChange={setOtherAllow} step="1000" />
          <NumberField label="Professional tax paid (₹)" value={pt} onChange={setPt} step="100" />
          <NumberField label="Rent paid (₹, annual)" value={rent} onChange={setRent} step="1000" />
          <SelectField label="City of residence (for HRA)" value={city} onChange={setCity} options={HRA_CITIES} />
          <NumberField label={`${sec(year, "80C")} and other deductions (₹, old regime only)`} value={otherDed} onChange={setOtherDed} step="1000" />
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">{yearLabel}</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="New regime" value={inr(n.total)} />
            <Stat label="Old regime" value={inr(o.total)} />
            <Stat primary label={`Lower tax · ${better}`} value={inr(lower)} />
          </div>
          <Table
            head={["", "New regime", "Old regime"]}
            rows={[
              row("Gross salary", (r) => r.gross),
              row(`Less: HRA exempt u/s ${sec(year, "10(13A)")}`, (r) => r.hraEx),
              row("Less: standard deduction", (r) => r.standardDeduction),
              row("Less: professional tax", (r) => r.ptDed),
              row(`Less: ${sec(year, "80C")} and other deductions`, (r) => r.other),
              row("Taxable income", (r) => r.taxable),
              row("Tax on slabs", (r) => r.slabTax),
              row(`Rebate u/s ${sec(year, "87A")}`, (r) => r.rebate),
              row("Surcharge", (r) => r.surcharge),
              row("Health & education cess (4%)", (r) => r.cess),
              row("Total tax payable", (r) => r.total),
              row("Monthly TDS (approx.)", (r) => Math.round(r.total / 12)),
            ]}
          />
          <Note>
            HRA exemption (old regime) is the least of HRA received {inr(h.actual)}, rent less 10% of basic + DA{" "}
            {inr(h.rentLess10)}, and {half ? "50%" : "40%"} of basic + DA {inr(h.cityLimit)} ={" "}
            {inr(h.exempt)}. Professional tax is deductible up to ₹2,500 in the old regime only; the new regime allows only
            the standard deduction (and employer NPS u/s {sec(year, "80CCD(2)")}, not included here). Resident individual below 60.
          </Note>
        </>
      }
    />
  );
}
