"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { TAX_YEAR, TAX_YEARS, type TaxYear } from "@/lib/tax";
import { HRA_CITIES, hraAtHalfSalary, hraExemption, type HraCity } from "@/lib/tax-extra";
import { sec } from "@/lib/sections";
import { Layout, Note, NumberField, SelectField, Stat, Table, YearField } from "./parts";

export default function Hra() {
  const [basic, setBasic] = useState(720000);
  const [da, setDa] = useState(0);
  const [hra, setHra] = useState(288000);
  const [rent, setRent] = useState(240000);
  const [city, setCity] = useState<HraCity>("metro");
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);

  const half = hraAtHalfSalary(city, year);
  const h = hraExemption(basic, da, hra, rent, half);
  const limbs = [
    { label: "Actual HRA received", value: h.actual },
    { label: "Rent paid less 10% of salary", value: h.rentLess10 },
    { label: `${half ? "50%" : "40%"} of salary (basic + DA)`, value: h.cityLimit },
  ];
  const least = rent > 0 ? limbs.reduce((m, l) => (l.value < m.value ? l : m), limbs[0]) : null;

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={setYear} />
          <NumberField label="Basic salary (₹, annual)" value={basic} onChange={setBasic} step="10000" />
          <NumberField label="Dearness allowance forming part of retirement benefits (₹, annual)" value={da} onChange={setDa} step="1000" />
          <NumberField label="HRA received (₹, annual)" value={hra} onChange={setHra} step="1000" />
          <NumberField label="Rent paid (₹, annual)" value={rent} onChange={setRent} step="1000" />
          <SelectField
            label="City of residence"
            value={city}
            onChange={setCity}
            options={HRA_CITIES}
          />
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">
            {TAX_YEARS.find((t) => t.value === year)?.label} · Section {sec(year, "10(13A)")}, Rule {year === "2026-27" ? "279" : "2A"} · {half ? "50%" : "40%"} city limit
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="HRA exempt" value={inr(h.exempt)} />
            <Stat label="HRA taxable" value={inr(h.taxable)} />
            <Stat label="Exempt per month" value={inr(h.exempt / 12)} />
          </div>
          <Table
            head={["Limit", "Amount", ""]}
            rows={limbs.map((l) => [l.label, inr(l.value), least === l ? "Least" : ""])}
          />
          <Note>
            Salary here means basic plus dearness allowance that forms part of retirement benefits (plus commission at a
            fixed percentage of turnover, if any). Delhi, Mumbai, Kolkata and Chennai qualify for 50%; from tax year
            2026-27 Bengaluru, Hyderabad, Pune and Ahmedabad do too. Other cities take 40%. No exemption if no rent is paid. HRA exemption is available only in
            the old regime. If rent exceeds ₹1 lakh a year, the landlord&apos;s PAN must be given to the employer.
          </Note>
        </>
      }
    />
  );
}
