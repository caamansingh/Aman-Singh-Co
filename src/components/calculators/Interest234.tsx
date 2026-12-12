"use client";

import { useState } from "react";
import { inr, TAX_YEAR, TAX_YEARS, type TaxYear } from "@/lib/tax";
import { floor100, fmtDate, fyStart, monthsInclusive, nextDay, parseDate, pos } from "@/lib/tax-extra";
import { sec } from "@/lib/sections";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings, YearField } from "./parts";

function DateField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input type="date" className="field" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

type Payer = "regular" | "presumptive";

// Non-audit business returns are due 31 August from FY 2025-26; other non-audit returns 31 July.
const defaultDates = (year: TaxYear, payer: Payer) => {
  const y = fyStart(year);
  const month = payer === "presumptive" && y >= 2025 ? "08-31" : "07-31";
  return { due: `${y + 1}-${month}`, filed: `${y + 1}-10-15` };
};

export default function Interest234() {
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);
  const [payer, setPayer] = useState<Payer>("regular");
  const [assessed, setAssessed] = useState(400000);
  const [tds, setTds] = useState(100000);
  const [p1, setP1] = useState(30000);
  const [p2, setP2] = useState(60000);
  const [p3, setP3] = useState(60000);
  const [p4, setP4] = useState(50000);
  const [due, setDue] = useState(defaultDates(TAX_YEAR, "regular").due);
  const [filed, setFiled] = useState(defaultDates(TAX_YEAR, "regular").filed);

  const changeYear = (v: TaxYear) => {
    setYear(v);
    const d = defaultDates(v, payer);
    setDue(d.due);
    setFiled(d.filed);
  };

  const changePayer = (v: Payer) => {
    setPayer(v);
    setDue(defaultDates(year, v).due);
  };

  const y = fyStart(year);
  const net = Math.max(0, pos(assessed) - pos(tds));
  const presumptive = payer === "presumptive";
  const paid = presumptive ? [0, 0, 0, pos(p1)] :[pos(p1), pos(p2), pos(p3), pos(p4)];
  const cum = paid.reduce<number[]>((a, v, i) => [...a, (i ? a[i - 1] : 0) + v], []);
  const advanceTotal = cum[3];
  const applicable = net >= 10000;

  const dueD = parseDate(due);
  const filedD = parseDate(filed);

  // 234A: tax unpaid after TDS and advance tax, from the day after the due date to the filing date.
  const unpaidA = floor100(net - advanceTotal);
  const monthsA = dueD && filedD ? monthsInclusive(nextDay(dueD), filedD) : 0;
  const i234A = Math.round(unpaidA * 0.01 * monthsA);

  // 234B: advance tax below 90% of assessed tax; from 1 April after the year to the filing date.
  const shortB = applicable && advanceTotal < 0.9 * net ? floor100(net - advanceTotal) : 0;
  const monthsB = filedD && shortB > 0 ? monthsInclusive({ y: y + 1, m: 4, d: 1 }, filedD) : 0;
  const i234B = Math.round(shortB * 0.01 * monthsB);

  // 234C: deferment of instalments.
  const plan = presumptive
    ? [{ date: `15 Mar ${y + 1}`, req: 1, safe: 1, months: 1, idx: 3 }]
    : [
        { date: `15 Jun ${y}`, req: 0.15, safe: 0.12, months: 3, idx: 0 },
        { date: `15 Sep ${y}`, req: 0.45, safe: 0.36, months: 3, idx: 1 },
        { date: `15 Dec ${y}`, req: 0.75, safe: 0.75, months: 3, idx: 2 },
        { date: `15 Mar ${y + 1}`, req: 1, safe: 1, months: 1, idx: 3 },
      ];
  const rowsC = plan.map((p) => {
    const required = net * p.req;
    const paidBy = cum[p.idx];
    const short = applicable && paidBy < net * p.safe ? floor100(required - paidBy) : 0;
    const interest = Math.round(short * 0.01 * p.months);
    return { ...p, required, paidBy, short, interest };
  });
  const i234C = rowsC.reduce((s, r) => s + r.interest, 0);
  const totalInterest = i234A + i234B + i234C;
  const yearLabel = TAX_YEARS.find((t) => t.value === year)?.label ?? year;

  const instLabels = presumptive
    ? [`Advance tax paid by 15 Mar ${y + 1} (₹)`, "", "", ""]
    : [
        `Paid on or before 15 Jun ${y} (₹)`,
        `Paid 16 Jun - 15 Sep ${y} (₹)`,
        `Paid 16 Sep - 15 Dec ${y} (₹)`,
        `Paid 16 Dec ${y} - 15 Mar ${y + 1} (₹)`,
      ];

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={changeYear} />
          <SelectField
            label="Taxpayer type"
            value={payer}
            onChange={changePayer}
            options={[
              { value: "regular", label: "Regular (four instalments)" },
              { value: "presumptive", label: `Presumptive - section ${[...new Set([sec(year, "44AD"), sec(year, "44ADA")])].join(" / ")} (single instalment)` },
            ]}
          />
          <NumberField label="Tax on assessed / returned income (₹)" value={assessed} onChange={setAssessed} step="1000" />
          <NumberField label="TDS / TCS (₹)" value={tds} onChange={setTds} step="1000" />
          <NumberField label={instLabels[0]} value={p1} onChange={setP1} step="1000" />
          {!presumptive && (
            <>
              <NumberField label={instLabels[1]} value={p2} onChange={setP2} step="1000" />
              <NumberField label={instLabels[2]} value={p3} onChange={setP3} step="1000" />
              <NumberField label={instLabels[3]} value={p4} onChange={setP4} step="1000" />
            </>
          )}
          <DateField label="Return due date" value={due} onChange={setDue} />
          <p className="t-fine">
            31 July for salary and other non-business returns, 31 August for business returns not needing audit, 31 October
            for audit cases. Change the date if yours differs.
          </p>
          <DateField label="Date of filing (self-assessment tax paid)" value={filed} onChange={setFiled} />
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">{yearLabel}</p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Stat label={sec(year, "234A")} value={inr(i234A)} />
            <Stat label={sec(year, "234B")} value={inr(i234B)} />
            <Stat label={sec(year, "234C")} value={inr(i234C)} />
            <Stat primary label="Total interest" value={inr(totalInterest)} />
          </div>
          <Table
            head={["Instalment", "Required", "Paid by date", "Shortfall", "Interest"]}
            rows={rowsC.map((r) => [
              `${r.date} (${Math.round(r.req * 100)}%)`,
              inr(r.required),
              inr(r.paidBy),
              inr(r.short),
              inr(r.interest),
            ])}
          />
          <Workings
            lines={[
              `Assessed tax ${inr(pos(assessed))} less TDS / TCS ${inr(pos(tds))} = ${inr(net)}`,
              `Advance tax paid ${inr(advanceTotal)}${applicable ? "" : ` (net tax below ₹10,000 - no ${sec(year, "234B")} / ${sec(year, "234C")})`}`,
              dueD && filedD
                ? `${sec(year, "234A")}: ${inr(unpaidA)} × 1% × ${monthsA} month(s) from ${fmtDate(nextDay(dueD))} to ${fmtDate(filedD)} = ${inr(i234A)}`
                : `${sec(year, "234A")}: enter valid dates`,
              shortB > 0
                ? `${sec(year, "234B")}: advance tax below 90% · ${inr(shortB)} × 1% × ${monthsB} month(s) from 01 Apr ${y + 1} = ${inr(i234B)}`
                : `${sec(year, "234B")}: not applicable - advance tax is at least 90% of assessed tax`,
              `${sec(year, "234C")}: ${inr(i234C)} (see table)`,
            ]}
          />
          <Note>
            Each part of a month counts as a full month; amounts are rounded down to the nearest ₹100. Self-assessment tax is
            assumed paid on the filing date. Section {sec(year, "234C")} safe harbour: no interest for the first two instalments if 12% and 36% are
            paid. Shortfalls caused by capital gains, dividends or other income arising after an instalment date are not
            excluded. Not for senior citizens without business income, who need not pay advance tax.
          </Note>
        </>
      }
    />
  );
}
