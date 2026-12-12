"use client";

import { useState } from "react";
import { computeTax, inr, pct, TAX_YEAR, TAX_YEARS, type Regime, type TaxYear } from "@/lib/tax";
import { div, pos, REGIME_OPTIONS } from "@/lib/tax-extra";
import { sec } from "@/lib/sections";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings, YearField } from "./parts";

type Scheme = "44AD" | "44ADA";

const LAKH = 100000;
const CRORE = 10000000;

export default function BusinessTax() {
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);
  const [scheme, setScheme] = useState<Scheme>("44AD");
  const [regime, setRegime] = useState<Regime>("new");
  const [digital, setDigital] = useState(15000000);
  const [cash, setCash] = useState(500000);
  const [bookProfit, setBookProfit] = useState(750000);
  const [other, setOther] = useState(0);
  const [deductions, setDeductions] = useState(0);

  const dig = pos(digital);
  const csh = pos(cash);
  const receipts = dig + csh;
  const cashShare = div(csh, receipts);
  const lowCash = cashShare <= 0.05;

  const limit = scheme === "44AD" ? (lowCash ? 3 * CRORE : 2 * CRORE) : lowCash ? 75 * LAKH : 50 * LAKH;
  const eligible = receipts <= limit;
  const presumptive = scheme === "44AD" ? dig * 0.06 + csh * 0.08 : receipts * 0.5;

  const opts = { year, deductions: regime === "old" ? pos(deductions) : 0, salaried: false };
  const presTax = computeTax(presumptive + pos(other), regime, opts);
  const bookTax = computeTax(pos(bookProfit) + pos(other), regime, opts);
  const yearLabel = TAX_YEARS.find((y) => y.value === year)?.label ?? year;

  const lines =
    scheme === "44AD"
      ? [
          `Digital receipts ${inr(dig)} × 6% = ${inr(dig * 0.06)}`,
          `Cash receipts ${inr(csh)} × 8% = ${inr(csh * 0.08)}`,
          `Presumptive income = ${inr(presumptive)}`,
          `Cash receipts are ${pct(cashShare * 100)} of turnover → limit ${inr(limit)}`,
        ]
      : [
          `Gross receipts ${inr(receipts)} × 50% = ${inr(presumptive)}`,
          `Cash receipts are ${pct(cashShare * 100)} of receipts → limit ${inr(limit)}`,
        ];

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={setYear} />
          <SelectField
            label="Presumptive scheme"
            value={scheme}
            onChange={setScheme}
            options={[
              { value: "44AD", label: `Section ${sec(year, "44AD")} - business` },
              { value: "44ADA", label: `Section ${sec(year, "44ADA")} - profession` },
            ]}
          />
          <SelectField label="Tax regime" value={regime} onChange={setRegime} options={REGIME_OPTIONS} />
          <NumberField
            label={scheme === "44AD" ? "Turnover received through banking / digital modes (₹)" : "Receipts through banking / digital modes (₹)"}
            value={digital}
            onChange={setDigital}
            step="10000"
          />
          <NumberField
            label={scheme === "44AD" ? "Turnover received in cash (₹)" : "Receipts in cash (₹)"}
            value={cash}
            onChange={setCash}
            step="10000"
          />
          <NumberField label="Net profit as per books (₹)" value={bookProfit} onChange={setBookProfit} step="10000" />
          <NumberField label="Other income (₹)" value={other} onChange={setOther} step="1000" />
          {regime === "old" && (
            <NumberField label="Chapter VI-A deductions (₹)" value={deductions} onChange={setDeductions} step="1000" />
          )}
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">
            {yearLabel} · {regime === "new" ? "New regime" : "Old regime"}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label={`Presumptive income (section ${sec(year, scheme)})`} value={inr(presumptive)} />
            <Stat primary label="Tax - presumptive" value={eligible ? inr(presTax.total) : "Not eligible"} />
            <Stat label="Tax - regular books" value={inr(bookTax.total)} />
          </div>
          <Table
            head={["", "Presumptive", "Regular books"]}
            rows={[
              ["Business / professional income", inr(presumptive), inr(pos(bookProfit))],
              ["Other income", inr(pos(other)), inr(pos(other))],
              ["Less: deductions", inr(presTax.deductions), inr(bookTax.deductions)],
              ["Taxable income", inr(presTax.taxable), inr(bookTax.taxable)],
              ["Tax on slabs", inr(presTax.slabTax), inr(bookTax.slabTax)],
              [`Rebate u/s ${sec(year, "87A")}`, inr(presTax.rebate), inr(bookTax.rebate)],
              ["Surcharge", inr(presTax.surcharge), inr(bookTax.surcharge)],
              ["Health & education cess (4%)", inr(presTax.cess), inr(bookTax.cess)],
              ["Total tax payable", eligible ? inr(presTax.total) : "Not eligible", inr(bookTax.total)],
            ]}
          />
          <Workings
            lines={[
              ...lines,
              eligible
                ? `Receipts ${inr(receipts)} are within the limit - section ${sec(year, scheme)} can be opted.`
                : `Receipts ${inr(receipts)} exceed the limit - section ${sec(year, scheme)} is not available; maintain books and get them audited if required.`,
            ]}
          />
          <Note>
            Business (section {sec(year, "44AD")}): 6% of turnover received by account-payee cheque, draft or electronic modes (by the return due date), 8% of
            the rest; limit ₹3 crore if cash receipts are 5% or less, else ₹2 crore. Profession (section {sec(year, "44ADA")}): 50% of gross receipts of a
            specified profession; limit ₹75 lakh if cash receipts are 5% or less, else ₹50 lakh. A higher income can be
            declared. Under the business scheme, declaring lower profit within five years of opting in bars the scheme for the next five
            years and may require a tax audit u/s {sec(year, "44AB")}. Resident individual below 60; salary not included.
          </Note>
        </>
      }
    />
  );
}
