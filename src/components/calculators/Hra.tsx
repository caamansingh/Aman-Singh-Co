"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { hraExemption } from "@/lib/tax-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table } from "./parts";

export default function Hra() {
  const [basic, setBasic] = useState(720000);
  const [da, setDa] = useState(0);
  const [hra, setHra] = useState(288000);
  const [rent, setRent] = useState(240000);
  const [city, setCity] = useState<"metro" | "other">("metro");

  const h = hraExemption(basic, da, hra, rent, city === "metro");
  const limbs = [
    { label: "Actual HRA received", value: h.actual },
    { label: "Rent paid less 10% of salary", value: h.rentLess10 },
    { label: `${city === "metro" ? "50%" : "40%"} of salary (basic + DA)`, value: h.cityLimit },
  ];
  const least = rent > 0 ? limbs.reduce((m, l) => (l.value < m.value ? l : m), limbs[0]) : null;

  return (
    <Layout
      inputs={
        <>
          <NumberField label="Basic salary (₹, annual)" value={basic} onChange={setBasic} step="10000" />
          <NumberField label="Dearness allowance forming part of retirement benefits (₹, annual)" value={da} onChange={setDa} step="1000" />
          <NumberField label="HRA received (₹, annual)" value={hra} onChange={setHra} step="1000" />
          <NumberField label="Rent paid (₹, annual)" value={rent} onChange={setRent} step="1000" />
          <SelectField
            label="City of residence"
            value={city}
            onChange={setCity}
            options={[
              { value: "metro", label: "Delhi, Mumbai, Kolkata or Chennai (50%)" },
              { value: "other", label: "Any other city (40%)" },
            ]}
          />
        </>
      }
      results={
        <>
          <p className="mb-4 text-xs tracking-[0.16em] text-muted uppercase">Section 10(13A) · Rule 2A</p>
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
            fixed percentage of turnover, if any). Only Delhi, Mumbai, Kolkata and Chennai qualify for 50% - Bengaluru,
            Hyderabad, Pune and other cities take 40%. No exemption if no rent is paid. HRA exemption is available only in
            the old regime. If rent exceeds ₹1 lakh a year, the landlord&apos;s PAN must be given to the employer. Check the
            rules notified under the Income-tax Act, 2025 for tax year 2026-27 onwards.
          </Note>
        </>
      }
    />
  );
}
