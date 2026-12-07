"use client";

import Link from "next/link";
import { useState } from "react";
import { calculators, type CalcGroup } from "@/lib/calculators";

const COMMON: CalcGroup[] = ["Income Tax", "GST", "Business & Finance"];

export default function CalculatorBrowser() {
  const [segment, setSegment] = useState<"common" | "industry">("common");
  const [group, setGroup] = useState<CalcGroup | "All">("All");

  const common = calculators.filter((c) => c.group !== "Gems & Jewellery");
  const industry = calculators.filter((c) => c.group === "Gems & Jewellery");
  const groups: CalcGroup[] = segment === "common" ? COMMON.filter((g) => group === "All" || g === group) : ["Gems & Jewellery"];

  const tab = (key: "common" | "industry", title: string, count: number, note: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={segment === key}
      onClick={() => {
        setSegment(key);
        setGroup("All");
      }}
      className={`flex-1 border p-6 text-left transition-colors ${
        segment === key ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
      }`}
    >
      <span className="flex items-baseline justify-between">
        <span className="font-serif text-2xl">{title}</span>
        <span className={`text-sm ${segment === key ? "text-mist" : "text-muted"}`}>{count} tools</span>
      </span>
      <span className={`mt-2 block text-sm ${segment === key ? "text-mist" : ""}`}>{note}</span>
    </button>
  );

  return (
    <>
      <div className="mb-10 flex flex-col gap-3 sm:flex-row" role="tablist">
        {tab("common", "Common calculators", common.length, "Income tax, GST and business finance tools for every taxpayer and business.")}
        {tab("industry", "Industry specific", industry.length, "Gold, diamond and manufacturing tools for the gems and jewellery trade.")}
      </div>

      {segment === "common" && (
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {(["All", ...COMMON] as const).map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`border px-4 py-2 text-sm ${group === g ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"}`}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      {groups.map((g) => {
        const list = calculators.filter((c) => c.group === g);
        return (
          <div key={g} className="mb-14 last:mb-0">
            <div className="mb-6 flex items-baseline justify-between border-b border-ink pb-3">
              <h2 className="font-serif text-3xl">{g}</h2>
              <span className="text-sm text-muted">{list.length} tools</span>
            </div>
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {list.map((c) => (
                <li key={c.slug} className="bg-white">
                  <Link href={`/calculators/${c.slug}`} className="group flex h-full flex-col p-6 hover:bg-haze">
                    <p className="font-serif text-xl text-ink">{c.title}</p>
                    <p className="mt-2 flex-1 text-sm">{c.summary}</p>
                    <span className="mt-4 text-sm font-medium text-ink">
                      Open <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}
