"use client";

import { useState } from "react";
import { computeTax, inr, TAX_YEAR, TAX_YEARS, type Regime, type TaxYear } from "@/lib/tax";
import { pos, REGIME_OPTIONS, YES_NO } from "@/lib/tax-extra";
import { sec } from "@/lib/sections";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings, YearField } from "./parts";

type Asset = "equity" | "property" | "unlisted" | "debt" | "other";

const ASSETS: { value: Asset; label: string }[] = [
  { value: "equity", label: "Listed equity shares / equity mutual funds (STT paid)" },
  { value: "property", label: "Land or building" },
  { value: "unlisted", label: "Unlisted shares" },
  { value: "debt", label: "Debt mutual funds bought on/after 1 Apr 2023" },
  { value: "other", label: "Other assets (gold, jewellery etc.)" },
];

const LTCG_112A_EXEMPTION = 125000;

export default function CapitalGains() {
  const [year, setYear] = useState<TaxYear>(TAX_YEAR);
  const [asset, setAsset] = useState<Asset>("equity");
  const [regime, setRegime] = useState<Regime>("new");
  const [sale, setSale] = useState(1000000);
  const [expenses, setExpenses] = useState(0);
  const [cost, setCost] = useState(600000);
  const [improvement, setImprovement] = useState(0);
  const [months, setMonths] = useState(30);
  const [otherIncome, setOtherIncome] = useState(800000);
  const [preJuly, setPreJuly] = useState<"yes" | "no">("yes");
  const [indexedCost, setIndexedCost] = useState(0);

  const ltThreshold = asset === "equity" ? 12 : 24;
  const longTerm = asset !== "debt" && pos(months) > ltThreshold;
  const gain = pos(sale) - pos(expenses) - pos(cost) - pos(improvement);
  const g = Math.max(0, gain);

  const slabRate = asset === "debt" || (!longTerm && asset !== "equity");
  const kind = asset === "debt" ? `Deemed short-term (section ${sec(year, "50AA")})` : longTerm ? "Long-term" : "Short-term";

  // Special-rate computation (standalone: rate × gain, plus 4% cess).
  let section = "";
  let rate = 0;
  let exemption = 0;
  if (!slabRate) {
    if (asset === "equity") {
      section = longTerm ? "112A" : "111A";
      rate = longTerm ? 0.125 : 0.2;
      exemption = longTerm ? Math.min(g, LTCG_112A_EXEMPTION) : 0;
    } else {
      section = "112";
      rate = 0.125;
    }
  }
  const taxableGain = g - exemption;
  let baseTax = rate * taxableGain;

  // Optional 20% with indexation for land / building acquired before 23 Jul 2024 (residents).
  const indexOption = asset === "property" && longTerm && preJuly === "yes" && pos(indexedCost) > 0;
  const indexedGain = Math.max(0, pos(sale) - pos(expenses) - pos(indexedCost));
  const indexedTax = indexedGain * 0.2;
  const useIndexed = indexOption && indexedTax < baseTax;
  if (useIndexed) baseTax = indexedTax;

  // Slab-rate gains: incremental tax over other income.
  const without = computeTax(pos(otherIncome), regime, { year, salaried: false });
  const withGain = computeTax(pos(otherIncome) + g, regime, { year, salaried: false });
  const slabBase = Math.max(0, withGain.total - withGain.cess - (without.total - without.cess));
  const slabCess = Math.max(0, withGain.cess - without.cess);

  const tax = slabRate ? slabBase : baseTax;
  const cess = slabRate ? slabCess : baseTax * 0.04;
  const total = Math.round(tax + cess);
  const yearLabel = TAX_YEARS.find((y) => y.value === year)?.label ?? year;

  const rateLabel = slabRate
    ? "Slab rate"
    : useIndexed
      ? "20% with indexation"
      : `${(rate * 100).toFixed(rate === 0.125 ? 1 : 0)}% u/s ${sec(year, section)}`;

  const lines = [
    `Sale consideration ${inr(pos(sale))}`,
    `Less: transfer expenses ${inr(pos(expenses))}`,
    `Less: cost of acquisition ${inr(pos(cost))}`,
    `Less: cost of improvement ${inr(pos(improvement))}`,
    `${kind} capital ${gain < 0 ? "loss" : "gain"} = ${inr(gain)}`,
  ];
  if (exemption > 0) lines.push(`Less: exemption u/s ${sec(year, "112A")} ${inr(exemption)} → taxable ${inr(taxableGain)}`);
  if (indexOption)
    lines.push(
      `Option: ${inr(indexedGain)} × 20% (indexed) = ${inr(indexedTax)} vs ${inr(rate * taxableGain)} at 12.5% → ${useIndexed ? "indexation" : "12.5%"} is lower`,
    );
  if (slabRate) lines.push(`Tax with gain ${inr(withGain.total)} less tax without gain ${inr(without.total)}`);

  return (
    <Layout
      inputs={
        <>
          <YearField value={year} onChange={setYear} />
          <SelectField label="Asset type" value={asset} onChange={setAsset} options={ASSETS} />
          <NumberField label="Sale consideration (₹)" value={sale} onChange={setSale} step="10000" />
          <NumberField label="Transfer expenses (₹)" value={expenses} onChange={setExpenses} step="1000" />
          <NumberField label="Cost of acquisition (₹)" value={cost} onChange={setCost} step="10000" />
          <NumberField label="Cost of improvement (₹)" value={improvement} onChange={setImprovement} step="1000" />
          <NumberField label="Holding period (months)" value={months} onChange={setMonths} step="1" suffix="mo" />
          {asset === "property" && (
            <>
              <SelectField label="Resident, acquired before 23 Jul 2024?" value={preJuly} onChange={setPreJuly} options={YES_NO} />
              {preJuly === "yes" && (
                <NumberField
                  label="Indexed cost of acquisition + improvement (₹, for 20% option)"
                  value={indexedCost}
                  onChange={setIndexedCost}
                  step="10000"
                />
              )}
            </>
          )}
          <NumberField label="Other taxable income (₹, for slab-rate gains)" value={otherIncome} onChange={setOtherIncome} step="10000" />
          <SelectField label="Tax regime" value={regime} onChange={setRegime} options={REGIME_OPTIONS} />
        </>
      }
      results={
        <>
          <p className="t-label mb-4 text-muted">
            {yearLabel} · {kind}
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label={gain < 0 ? "Capital loss" : "Capital gain"} value={inr(gain)} />
            <Stat label={`Tax · ${rateLabel}`} value={inr(tax)} />
            <Stat primary label="Tax + cess" value={inr(total)} />
          </div>
          <Table
            head={["", "Amount"]}
            rows={[
              ["Capital gain / (loss)", inr(gain)],
              [`Exemption u/s ${sec(year, "112A")}`, inr(exemption)],
              ["Taxable gain", inr(slabRate ? g : useIndexed ? indexedGain : taxableGain)],
              ["Tax", inr(tax)],
              ["Health & education cess (4%)", inr(cess)],
              ["Total", inr(total)],
            ]}
          />
          <Workings lines={lines} />
          <Note>
            Rates for transfers on or after 23 Jul 2024: STCG on listed equity 20% (section {sec(year, "111A")}); LTCG 12.5% without indexation
            (sections {sec(year, "112")} / {sec(year, "112A")}) with ₹1.25 lakh a year exempt for listed equity. Long-term means more than 12 months for listed equity and
            more than 24 months otherwise. Debt funds bought on/after 1 Apr 2023 are taxed at slab rates whatever the holding
            period. Residents (individual / HUF) may pay 20% with indexation on land or building acquired before 23 Jul 2024
            if lower. Special-rate tax is shown without surcharge (capped at 15% on listed-equity gains) and without adjusting unused
            basic exemption; the section {sec(year, "87A")} rebate is not available against these gains. Exemptions u/s {sec(year, "54")}, {sec(year, "54EC")}, {sec(year, "54F")} and set-off
            of losses are not considered.
          </Note>
        </>
      }
    />
  );
}
