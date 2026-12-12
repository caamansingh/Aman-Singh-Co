"use client";

import { useState } from "react";
import { computeTax, inr, TAX_YEAR, TAX_YEARS, type TaxYear } from "@/lib/tax";
import { pos, YES_NO } from "@/lib/tax-extra";
import { sec } from "@/lib/sections";
import { Layout, Note, NumberField, SelectField, Stat, Table, YearField } from "./parts";

export default function Deductions() {
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);
  const [income, setIncome] = useState(1500000);
  const [salaried, setSalaried] = useState<"yes" | "no">("yes");
  const [senior, setSenior] = useState<"yes" | "no">("no");
  const [c80, setC80] = useState(180000);
  const [nps, setNps] = useState(50000);
  const [medSelf, setMedSelf] = useState(22000);
  const [medParents, setMedParents] = useState(35000);
  const [parentsSenior, setParentsSenior] = useState<"yes" | "no">("yes");
  const [eduLoan, setEduLoan] = useState(0);
  const [don100, setDon100] = useState(0);
  const [don50, setDon50] = useState(10000);
  const [savings, setSavings] = useState(12000);
  const [deposits, setDeposits] = useState(0);
  const [homeLoan, setHomeLoan] = useState(0);

  const isSenior = senior === "yes";
  const rows = [
    { label: `${sec(year, "80C")} - PF, PPF, ELSS, LIC, principal etc.`, claimed: pos(c80), allowed: Math.min(pos(c80), 150000) },
    { label: `${sec(year, "80CCD(1B)")} - additional NPS`, claimed: pos(nps), allowed: Math.min(pos(nps), 50000) },
    { label: `${sec(year, "80D")} - self, spouse, children`, claimed: pos(medSelf), allowed: Math.min(pos(medSelf), isSenior ? 50000 : 25000) },
    { label: `${sec(year, "80D")} - parents`, claimed: pos(medParents), allowed: Math.min(pos(medParents), parentsSenior === "yes" ? 50000 : 25000) },
    { label: `${sec(year, "80E")} - education loan interest`, claimed: pos(eduLoan), allowed: pos(eduLoan) },
    { label: `${sec(year, "80G")} - donations (100%)`, claimed: pos(don100), allowed: pos(don100) },
    { label: `${sec(year, "80G")} - donations (50%)`, claimed: pos(don50), allowed: pos(don50) * 0.5 },
    isSenior
      ? { label: `${sec(year, "80TTB")} - deposit interest (senior)`, claimed: pos(savings) + pos(deposits), allowed: Math.min(pos(savings) + pos(deposits), 50000) }
      : { label: `${sec(year, "80TTA")} - savings account interest`, claimed: pos(savings), allowed: Math.min(pos(savings), 10000) },
    { label: `${sec(year, "24(b)")} - self-occupied home loan interest`, claimed: pos(homeLoan), allowed: Math.min(pos(homeLoan), 200000) },
  ];
  const totalClaimed = rows.reduce((s, r) => s + r.claimed, 0);
  const total = rows.reduce((s, r) => s + r.allowed, 0);

  const opts = { year, salaried: salaried === "yes" };
  const before = computeTax(pos(income), "old", { ...opts, deductions: 0 });
  const after = computeTax(pos(income), "old", { ...opts, deductions: total });
  const saving = Math.max(0, before.total - after.total);
  const yearLabel = TAX_YEARS.find((y) => y.value === year)?.label ?? year;

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={setYear} />
          <NumberField label="Gross total income (₹)" value={income} onChange={setIncome} step="10000" />
          <SelectField label="Includes salary (standard deduction)?" value={salaried} onChange={setSalaried} options={YES_NO} />
          <SelectField label="Are you a senior citizen (60+)?" value={senior} onChange={setSenior} options={YES_NO} />
          <NumberField label={`${sec(year, "80C")} investments and payments (₹)`} value={c80} onChange={setC80} step="1000" />
          <NumberField label={`${sec(year, "80CCD(1B)")} own NPS contribution (₹)`} value={nps} onChange={setNps} step="1000" />
          <NumberField label={`${sec(year, "80D")} health insurance - self and family (₹)`} value={medSelf} onChange={setMedSelf} step="1000" />
          <NumberField label={`${sec(year, "80D")} health insurance - parents (₹)`} value={medParents} onChange={setMedParents} step="1000" />
          <SelectField label="Is either parent a senior citizen?" value={parentsSenior} onChange={setParentsSenior} options={YES_NO} />
          <NumberField label={`${sec(year, "80E")} education loan interest (₹)`} value={eduLoan} onChange={setEduLoan} step="1000" />
          <NumberField label={`${sec(year, "80G")} donations eligible for 100% (₹)`} value={don100} onChange={setDon100} step="1000" />
          <NumberField label={`${sec(year, "80G")} donations eligible for 50% (₹)`} value={don50} onChange={setDon50} step="1000" />
          <NumberField label="Savings account interest (₹)" value={savings} onChange={setSavings} step="500" />
          {isSenior && (
            <NumberField label="Fixed / recurring deposit interest (₹)" value={deposits} onChange={setDeposits} step="500" />
          )}
          <NumberField label="Home loan interest - self-occupied (₹)" value={homeLoan} onChange={setHomeLoan} step="1000" />
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">{yearLabel} · Old regime</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Total eligible deductions" value={inr(total)} />
            <Stat label="Tax after deductions" value={inr(after.total)} />
            <Stat primary label="Estimated tax saving" value={inr(saving)} />
          </div>
          <Table
            head={["Section", "Claimed", "Eligible"]}
            rows={[
              ...rows.map((r) => [r.label, inr(r.claimed), inr(r.allowed)]),
              ["Total", inr(totalClaimed), inr(total)],
            ]}
          />
          <Note>
            Deductions are available in the old regime only (the new regime allows employer NPS u/s {sec(year, "80CCD(2)")}, not included
            here). Section {sec(year, "80D")} limits are ₹25,000 each for self / family and for parents, ₹50,000 where the insured is a senior
            citizen; preventive health check-up up to ₹5,000 is within these limits. Section {sec(year, "80G")} is simplified: the 10%-of-income
            qualifying limit and cash donations above ₹2,000 are not checked. Tax saving uses the general old-regime slabs
            (below-60 exemption limit) and is indicative. Section numbers follow the Act in force for the year selected.
          </Note>
        </>
      }
    />
  );
}
