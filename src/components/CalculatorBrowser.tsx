"use client";

import Link from "next/link";
import { useState } from "react";
import { calculators, type CalcGroup } from "@/lib/calculators";

const COMMON: CalcGroup[] = ["Income Tax", "GST", "Business & Finance"];

export default function CalculatorBrowser() {
  const [segment, setSegment] = useState<"common" | "industry">("common");
  const [group, setGroup] = useState<CalcGroup | "All">("All");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const hits = needle
    ? calculators.filter((c) =>
        [c.title, c.summary, c.group].some((s) =>
          s.toLowerCase().includes(needle),
        ),
      )
    : [];

  const common = calculators.filter((c) => c.group !== "Gems & Jewellery");
  const industry = calculators.filter((c) => c.group === "Gems & Jewellery");
  const groups: CalcGroup[] =
    segment === "common"
      ? COMMON.filter((g) => group === "All" || g === group)
      : ["Gems & Jewellery"];

  const tab = (
    key: "common" | "industry",
    title: string,
    count: number,
    note: string,
  ) => (
    <button
      type="button"
      role="tab"
      aria-selected={segment === key}
      onClick={() => {
        setSegment(key);
        setGroup("All");
      }}
      className={`flex-1 rounded-xl border p-6 text-left transition-colors ${
        segment === key
          ? "border-ink bg-ink text-white"
          : "border-line bg-white text-ink hover:border-ink"
      }`}
    >
      <span className="flex items-baseline justify-between">
        <span className="t-card text-current">{title}</span>
        <span
          className={`text-sm ${segment === key ? "text-mist" : "text-muted"}`}
        >
          {count} tools
        </span>
      </span>
      <span
        className={`t-body mt-2 block ${segment === key ? "text-mist" : ""}`}
      >
        {note}
      </span>
    </button>
  );

  const card = (c: (typeof calculators)[number]) => (
    <li key={c.slug}>
      <Link href={`/calculators/${c.slug}`} className="group card-link">
        <p className="t-label text-muted">{c.group}</p>
        <p className="t-card mt-2">{c.title}</p>
        <p className="t-body mt-2 flex-1">{c.summary}</p>
        <span className="mt-4 text-sm font-semibold text-royal">
          Open{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </Link>
    </li>
  );

  return (
    <>
      <div className="relative mb-8">
        <svg
          aria-hidden
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search calculators, e.g. HRA, GST, gold loss, EMI"
          aria-label="Search calculators"
          className="field rounded-xl py-4 pl-12 text-base"
        />
      </div>

      {needle ? (
        <div aria-live="polite">
          <p className="t-meta mb-6">
            {hits.length} {hits.length === 1 ? "calculator" : "calculators"}{" "}
            match &ldquo;{q.trim()}&rdquo;
          </p>
          {hits.length > 0 ? (
            <ul className="card-grid sm:grid-cols-2 lg:grid-cols-3">
              {hits.map(card)}
            </ul>
          ) : (
            <div className="card text-center">
              <p className="t-card">No calculator matches that search</p>
              <p className="t-body mt-2">
                Try a broader word such as tax, GST, gold or loan.
              </p>
              <button
                type="button"
                onClick={() => setQ("")}
                className="mt-5 text-sm font-semibold text-royal hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row" role="tablist">
            {tab(
              "common",
              "Common calculators",
              common.length,
              "Income tax, GST and business finance tools for every taxpayer and business.",
            )}
            {tab(
              "industry",
              "Industry specific",
              industry.length,
              "Gold, diamond and manufacturing tools for the gems and jewellery trade.",
            )}
          </div>

          {segment === "common" && (
            <div
              className="mb-10 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter by category"
            >
              {(["All", ...COMMON] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={group === g}
                  onClick={() => setGroup(g)}
                  className={`chip ${group === g ? "chip-on" : "chip-off"}`}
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
                  <h2 className="t-sub">{g}</h2>
                  <span className="t-meta">{list.length} tools</span>
                </div>
                <ul className="card-grid sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/calculators/${c.slug}`}
                        className="group card-link"
                      >
                        <p className="t-card">{c.title}</p>
                        <p className="t-body mt-2 flex-1">{c.summary}</p>
                        <span className="mt-4 text-sm font-semibold text-royal">
                          Open{" "}
                          <span className="inline-block transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </>
      )}
    </>
  );
}
