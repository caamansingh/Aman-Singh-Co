"use client";

import type { ReactNode } from "react";
import { TAX_YEARS, type TaxYear } from "@/lib/tax";

/** Tax-year picker for income-tax calculators. */
export function YearField({ value, onChange }: { value: TaxYear; onChange: (v: TaxYear) => void }) {
  return <SelectField label="Tax year" value={value} onChange={onChange} options={TAX_YEARS} />;
}

/** Note shown under results, e.g. assumptions. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="mt-5 border-l-2 border-brass bg-white px-4 py-3 text-sm">{children}</p>;
}

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="border border-ink px-4 py-2 text-sm text-ink hover:bg-ink hover:text-white print:hidden"
    >
      Print / save as PDF
    </button>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  step = "any",
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: string;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <span className="relative block">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          step={step}
          className="field pr-12"
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted">
            {suffix}
          </span>
        )}
      </span>
    </label>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select className="field" value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Layout({ inputs, results }: { inputs: ReactNode; results: ReactNode }) {
  return (
    <div className="grid gap-px border border-line bg-line lg:grid-cols-5">
      <div className="space-y-5 bg-white p-6 sm:p-8 lg:col-span-2">
        <p className="text-xs font-medium tracking-[0.18em] text-ink uppercase">Details</p>
        {inputs}
        <p className="text-xs text-muted">Results update as you type.</p>
      </div>
      <div className="bg-haze p-6 sm:p-8 lg:col-span-3">{results}</div>
    </div>
  );
}

export function Stat({ label, value, primary = false }: { label: string; value: string; primary?: boolean }) {
  return (
    <div className={primary ? "bg-ink p-5 text-white" : "border border-line bg-white p-5"}>
      <p className={`text-[11px] tracking-[0.16em] uppercase ${primary ? "text-mist" : "text-muted"}`}>{label}</p>
      <p className={`mt-2 font-serif text-3xl ${primary ? "text-white" : "text-ink"}`}>{value}</p>
    </div>
  );
}

export function Workings({ lines }: { lines: string[] }) {
  return (
    <div className="mt-6 border-t border-line pt-5">
      <p className="mb-3 text-xs font-medium tracking-[0.18em] text-ink uppercase">Workings</p>
      <ol className="space-y-1.5 font-mono text-[13px] text-body">
        {lines.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ol>
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse bg-white text-sm">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} className="border-b border-ink px-4 py-2.5 text-left text-xs font-medium tracking-wide text-ink uppercase">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-0">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-2.5 ${j > 0 ? "text-right tabular-nums" : ""}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
