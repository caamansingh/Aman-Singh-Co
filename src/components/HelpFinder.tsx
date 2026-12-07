"use client";

import Link from "next/link";
import { useState } from "react";
import { calcBySlug } from "@/lib/calculators";
import { services } from "@/lib/content";
import { pad } from "@/components/ui";

type Audience = {
  key: string;
  label: string;
  note: string;
  intro: string;
  services: string[];
  extra?: { href: string; label: string };
  calcs: string[];
};

const AUDIENCES: Audience[] = [
  {
    key: "individuals",
    label: "Individuals and salaried",
    note: "Returns, regime choice, capital gains",
    intro:
      "Income-tax planning and filing for salaried individuals, professionals and investors, including notices and capital gains.",
    services: ["direct-tax"],
    calcs: ["income-tax", "regime-comparison", "hra", "capital-gains"],
  },
  {
    key: "business",
    label: "Businesses and companies",
    note: "GST, audit, company law",
    intro:
      "Ongoing GST, audit and corporate compliance for proprietors, firms and companies, delivered on a fixed calendar.",
    services: ["gst", "audit", "corporate"],
    calcs: ["gst-amount", "itc-reconciliation", "advance-tax", "tds"],
  },
  {
    key: "jewellery",
    label: "Jewellery manufacturers",
    note: "Gold loss, costing, job work",
    intro:
      "Metal-loss accounting, karigar costing, GST on job work and inventory reconciliation for gold and diamond jewellery manufacturers.",
    services: [],
    extra: {
      href: "/gems-and-jewellery",
      label: "Gems and jewellery practice",
    },
    calcs: ["gold-loss", "fine-gold", "jewellery-cost", "gold-reconciliation"],
  },
  {
    key: "promoters",
    label: "Promoters and growing firms",
    note: "CFO support, funding, cross-border",
    intro:
      "Finance leadership for promoters: MIS, cash flow, working capital, funding readiness and cross-border transactions.",
    services: ["advisory", "fema"],
    extra: { href: "/cfo-advisory", label: "CFO and corporate advisory" },
    calcs: ["working-capital", "break-even", "cagr", "emi"],
  },
];

/** "How can we help?" switcher: pick who you are, see the relevant services and tools. */
export default function HelpFinder() {
  const [active, setActive] = useState(AUDIENCES[0].key);
  const a = AUDIENCES.find((x) => x.key === active) ?? AUDIENCES[0];
  const svc = a.services
    .map((id) => services.find((s) => s.id === id))
    .filter((s) => s !== undefined);
  const calcs = a.calcs.map(calcBySlug).filter((c) => c !== undefined);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Who are you?"
        className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
      >
        {AUDIENCES.map((x, i) => {
          const on = x.key === active;
          return (
            <button
              key={x.key}
              type="button"
              role="tab"
              id={`tab-${x.key}`}
              aria-selected={on}
              aria-controls="help-panel"
              onClick={() => setActive(x.key)}
              className={`flex min-w-60 shrink-0 items-center gap-4 rounded-xl border p-4 text-left transition-colors lg:min-w-0 ${
                on
                  ? "border-royal bg-royal text-white"
                  : "border-line bg-white text-ink hover:border-royal"
              }`}
            >
              <span
                className={`font-serif text-xl font-semibold ${on ? "text-white/70" : "text-brass"}`}
              >
                {pad(i + 1)}
              </span>
              <span>
                <span className="block font-semibold">{x.label}</span>
                <span
                  className={`block text-sm ${on ? "text-white/80" : "text-muted"}`}
                >
                  {x.note}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="help-panel"
        role="tabpanel"
        aria-labelledby={`tab-${a.key}`}
        className="card lg:col-span-8"
      >
        <p className="t-lead text-ink">{a.intro}</p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="t-label text-muted">Relevant services</p>
            <ul className="mt-4 space-y-2">
              {svc.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="group flex items-center justify-between rounded-lg border border-line px-4 py-3 text-[15px] font-medium text-ink hover:border-royal hover:text-royal"
                  >
                    {s.title}
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
              {a.extra && (
                <li>
                  <Link
                    href={a.extra.href}
                    className="group flex items-center justify-between rounded-lg border border-line px-4 py-3 text-[15px] font-medium text-ink hover:border-royal hover:text-royal"
                  >
                    {a.extra.label}
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
          <div>
            <p className="t-label text-muted">Try a calculator</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {calcs.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/calculators/${c.slug}`}
                    className="block h-full rounded-lg bg-haze px-3 py-3 text-sm font-medium text-ink hover:bg-mist hover:text-royal"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-6">
          <Link
            href="/contact"
            className="rounded-md bg-royal px-6 py-3 text-[15px] font-semibold text-white hover:bg-royal-dark"
          >
            Discuss your requirement →
          </Link>
          <span className="t-meta">A personal reply from the firm.</span>
        </div>
      </div>
    </div>
  );
}
