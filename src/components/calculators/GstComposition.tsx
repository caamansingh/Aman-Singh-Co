"use client";

import { useState } from "react";
import { inr, pct } from "@/lib/tax";
import { compositionTax, GST_RATES, safe } from "@/lib/gst-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings } from "./parts";

type Category = "manufacturer" | "trader" | "restaurant" | "services";
type YesNo = "no" | "yes";

const CATEGORIES: { value: Category; label: string; rate: number }[] = [
  { value: "manufacturer", label: "Manufacturer - 1%", rate: 1 },
  { value: "trader", label: "Trader - 1% of taxable turnover", rate: 1 },
  { value: "restaurant", label: "Restaurant (no alcohol) - 5%", rate: 5 },
  { value: "services", label: "Service provider u/s 10(2A) - 6%", rate: 6 },
];

const LAKH = 100000;

export default function GstComposition() {
  const [category, setCategory] = useState<Category>("trader");
  const [special, setSpecial] = useState<YesNo>("no");
  const [excluded, setExcluded] = useState<YesNo>("no");
  const [interState, setInterState] = useState<YesNo>("no");
  const [prevTurnover, setPrevTurnover] = useState(10000000);
  const [turnover, setTurnover] = useState(10000000);
  const [rate, setRate] = useState("18");
  const [itc, setItc] = useState(1200000);

  const info = CATEGORIES.find((c) => c.value === category) ?? CATEGORIES[0];
  const services = category === "services";
  const limit = services ? 50 * LAKH : special === "yes" ? 75 * LAKH : 150 * LAKH;
  const prev = safe(prevTurnover);
  const base = safe(turnover);

  const reasons: string[] = [];
  if (prev > limit) reasons.push(`Preceding-year turnover ${inr(prev)} exceeds the limit of ${inr(limit)}.`);
  if (interState === "yes") reasons.push("Inter-state outward supplies are not allowed under composition.");
  if (category === "manufacturer" && excluded === "yes")
    reasons.push("Manufacturers of ice cream, pan masala, tobacco and other notified goods are excluded.");
  const eligible = reasons.length === 0;

  const r = Number(rate);
  const comp = compositionTax(base, limit, info.rate, r);
  const lapses = eligible && comp.lapses;
  // ITC on the regular-rate part after a lapse is not estimated here.
  const compTax = eligible ? comp.tax : (base * info.rate) / 100;
  const outputTax = (base * r) / 100;
  const regularTax = Math.max(0, outputTax - safe(itc));
  const saving = regularTax - compTax;

  return (
    <Layout
      inputs={
        <>
          <SelectField label="Type of business" value={category} onChange={setCategory} options={CATEGORIES} />
          {!services && (
            <SelectField
              label="Special category state?"
              value={special}
              onChange={setSpecial}
              options={[
                { value: "no", label: "No - limit ₹1.5 crore" },
                { value: "yes", label: "Yes - limit ₹75 lakh" },
              ]}
            />
          )}
          {category === "manufacturer" && (
            <SelectField
              label="Makes ice cream, pan masala, tobacco or other excluded goods?"
              value={excluded}
              onChange={setExcluded}
              options={[
                { value: "no", label: "No" },
                { value: "yes", label: "Yes" },
              ]}
            />
          )}
          <SelectField
            label="Any inter-state outward supply?"
            value={interState}
            onChange={setInterState}
            options={[
              { value: "no", label: "No" },
              { value: "yes", label: "Yes" },
            ]}
          />
          <NumberField label="Aggregate turnover, preceding year (₹)" value={prevTurnover} onChange={setPrevTurnover} />
          <NumberField
            label={category === "trader" ? "Taxable turnover of goods, this year (₹)" : "Turnover in the state, this year (₹)"}
            value={turnover}
            onChange={setTurnover}
          />
          <p className="t-label text-ink">Regular scheme</p>
          <SelectField label="Output GST rate" value={rate} onChange={setRate} options={GST_RATES} />
          <NumberField label="Eligible ITC for the year (₹)" value={itc} onChange={setItc} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Composition eligibility" value={!eligible ? "Not eligible" : lapses ? "Lapses mid-year" : "Eligible"} />
            <Stat label="Tax under composition" value={inr(compTax)} />
            <Stat label="Net GST under regular" value={inr(regularTax)} />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Stat
              primary
              label={saving >= 0 ? "Composition saves" : "Regular scheme saves"}
              value={inr(Math.abs(saving))}
            />
            <Stat label="Composition rate" value={pct(info.rate, 0)} />
          </div>
          {lapses && (
            <Note>
              Turnover this year crosses {inr(limit)}. Composition lapses from that day: {inr(comp.within)} is taxed at {info.rate}%
              and the remaining {inr(comp.excess)} at the regular rate of {r}% (before any input tax credit).
            </Note>
          )}
          {!eligible && (
            <ul className="mt-5 list-disc space-y-1 border-l-2 border-brass bg-white py-3 pr-4 pl-8 text-sm">
              {reasons.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
          <Table
            head={["", "Composition", "Regular"]}
            rows={[
              ["Turnover", inr(base), inr(base)],
              ["Rate", pct(info.rate, 0), pct(r, r % 1 === 0 ? 0 : 2)],
              ["Tax on turnover", inr(compTax), inr(outputTax)],
              ["Less: ITC", "Not allowed", inr(Math.min(safe(itc), outputTax))],
              ["Net GST payable", inr(compTax), inr(regularTax)],
            ]}
          />
          <Workings
            lines={[
              `Eligibility limit: ${inr(limit)}; preceding-year turnover ${inr(prev)}`,
              lapses
                ? `Composition: ${inr(comp.within)} × ${info.rate}% + ${inr(comp.excess)} × ${r}% = ${inr(compTax)}`
                : `Composition: ${inr(base)} × ${info.rate}% = ${inr(compTax)}`,
              `Regular: ${inr(base)} × ${r}% − ITC ${inr(safe(itc))} = ${inr(regularTax)}`,
            ]}
          />
          <Note>
            Composition tax is paid from the dealer&apos;s own pocket - it cannot be charged on the bill of supply and
            no ITC is allowed - while under the regular scheme GST is collected from customers and buyers can claim
            ITC. Weigh that, not just the tax amounts above. Manufacturers and traders may also supply services up to
            10% of turnover or ₹5 lakh, whichever is higher. Not available to non-resident or casual taxable persons, and manufacturers of ice cream, pan masala, tobacco and
            other notified goods. Service providers u/s 10(2A) must have turnover up to ₹50 lakh and pay 6% (3% CGST +
            3% SGST). All registrations on the same PAN must opt together.
          </Note>
        </>
      }
    />
  );
}
