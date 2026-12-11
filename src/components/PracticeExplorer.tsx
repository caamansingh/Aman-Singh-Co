"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Svg } from "./decor";

// Interactive view of the areas of experience. Factual labels only; audit and attestation are
// deliberately left out, as ICAI guidelines allow those to be shown only when a visitor asks.
const areas = [
  { label: "Direct Tax", title: "Direct taxation and tax planning", icon: "direct-tax", href: "/services#direct-tax",
    points: ["Income Tax Return Filing", "Corporate and Individual Tax Planning", "Tax Assessments and Appeals", "TDS and TCS Compliance"] },
  { label: "GST", title: "GST advisory and compliance", icon: "gst", href: "/services#gst",
    points: ["GST Registration", "GST Return Filing", "GST Reconciliation", "Input Tax Credit Advisory"] },
  { label: "Corporate", title: "Corporate and regulatory compliance", icon: "corporate", href: "/services#corporate",
    points: ["Companies Act Compliance", "ROC Filings", "Incorporation and Business Structuring", "Corporate Governance"] },
  { label: "FEMA", title: "FEMA and cross-border matters", icon: "fema", href: "/services#fema",
    points: ["Foreign Remittances", "Export and Import Compliance", "FEMA Advisory", "International Taxation"] },
  { label: "CFO", title: "Financial management and CFO functions", icon: "office", href: "/cfo-advisory",
    points: ["Virtual CFO Services", "Financial Controller Services", "Monthly MIS", "Cash Flow Forecasting"] },
  { label: "Costing", title: "Costing and profitability analysis", icon: "advisory", href: "/services#advisory",
    points: ["Profitability Analysis", "Cost Optimisation", "Budgeting and Forecasting", "MIS Reporting"] },
  { label: "Controls", title: "Internal controls and process improvement", icon: "audit", href: "/cfo-advisory",
    points: ["Internal Financial Controls", "Business Process Improvements", "Financial Process Automation"] },
  { label: "Capital", title: "Working capital management", icon: "email", href: "/cfo-advisory",
    points: ["Working Capital Management", "Cash Flow Forecasting", "Budgeting and Variance Analysis"] },
];

// Rupee mark for the working-capital tile.
const Rupee = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 4h12M6 9h12M9 4c6 0 6 10 0 10H6l8 7" />
  </svg>
);

const Icon = ({ name, size }: { name: string; size: number }) =>
  name === "email" ? <Rupee size={size} /> : <Svg name={name} size={size} />;

export default function PracticeExplorer() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % areas.length), 3500);
    return () => clearInterval(timer);
  }, [auto]);

  const area = areas[active];
  const choose = (i: number) => {
    setActive(i);
    setAuto(false);
  };

  return (
    <div className="on-dark hero-bg relative overflow-hidden rounded-3xl p-4 shadow-2xl shadow-ink/25 sm:p-6">
      <div aria-hidden className="absolute -top-24 -right-20 h-64 w-64 rounded-full bg-[#c9a96a]/20 blur-3xl" />

      <ul className="relative grid grid-cols-4 gap-2 sm:gap-3">
        {areas.map((a, i) => {
          const on = i === active;
          return (
            <li key={a.label}>
              <button
                type="button"
                aria-pressed={on}
                aria-label={a.title}
                onClick={() => choose(i)}
                onMouseEnter={() => choose(i)}
                className={`flex w-full cursor-pointer flex-col items-center gap-2 rounded-2xl border px-1 py-3 text-xs font-medium transition duration-300 sm:py-4 ${
                  on
                    ? "-translate-y-1 border-transparent bg-gradient-to-br from-[#f0e0b8] to-[#b89a5e] text-[#141a2e] shadow-lg shadow-[#c9a96a]/30 motion-reduce:translate-y-0"
                    : "border-white/10 bg-white/5 text-mist hover:border-white/30 hover:bg-white/10"
                }`}
              >
                <Icon name={a.icon} size={22} />
                {a.label}
              </button>
            </li>
          );
        })}
      </ul>

      <div key={area.label} className="panel-in relative mt-4 min-h-[17rem] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] p-6 backdrop-blur-sm sm:min-h-[14rem] sm:p-7">
        <span aria-hidden className="absolute -right-6 -bottom-8 text-white/[0.07]">
          <Icon name={area.icon} size={190} />
        </span>
        <p className="font-serif text-sm font-semibold text-champagne">
          {String(active + 1).padStart(2, "0")} / {String(areas.length).padStart(2, "0")}
        </p>
        <h3 className="t-sub mt-2">{area.title}</h3>
        <ul className="relative mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {area.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm text-mist [&>svg]:text-[#e6d3a8]">
              <Check />
              {p}
            </li>
          ))}
        </ul>
        <Link href={area.href} className="relative mt-5 inline-block text-sm font-semibold text-[#ecdcb4] hover:text-white">
          View details →
        </Link>
      </div>
    </div>
  );
}
