"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { safe } from "@/lib/gst-extra";
import { Layout, Note, NumberField, Stat, Table, Workings } from "./parts";

type Head = "igst" | "cgst" | "sgst";
type HeadInputs = { books: number; gstr2b: number; blocked: number; r42: number; r37: number };

const HEADS: { key: Head; label: string }[] = [
  { key: "igst", label: "IGST" },
  { key: "cgst", label: "CGST" },
  { key: "sgst", label: "SGST / UTGST" },
];

const DEFAULTS: Record<Head, HeadInputs> = {
  igst: { books: 250000, gstr2b: 240000, blocked: 0, r42: 2000, r37: 3000 },
  cgst: { books: 120000, gstr2b: 118000, blocked: 5000, r42: 1000, r37: 0 },
  sgst: { books: 120000, gstr2b: 118000, blocked: 5000, r42: 1000, r37: 0 },
};

function compute(v: HeadInputs) {
  const books = safe(v.books);
  const gstr2b = safe(v.gstr2b);
  const lower = Math.min(books, gstr2b);
  const blocked = safe(v.blocked);
  const reversals = safe(v.r42) + safe(v.r37);
  const eligible = Math.max(0, lower - blocked - reversals);
  const notIn2b = Math.max(0, books - gstr2b);
  const notInBooks = Math.max(0, gstr2b - books);
  return { books, gstr2b, lower, blocked, reversals, eligible, notIn2b, notInBooks };
}

export default function ItcReconciliation() {
  const [data, setData] = useState<Record<Head, HeadInputs>>(DEFAULTS);

  const set = (head: Head, field: keyof HeadInputs) => (n: number) =>
    setData((d) => ({ ...d, [head]: { ...d[head], [field]: n } }));

  const res = HEADS.map((h) => ({ ...h, ...compute(data[h.key]) }));
  const sum = (k: keyof ReturnType<typeof compute>) => res.reduce((a, r) => a + r[k], 0);
  const totalEligible = sum("eligible");
  const totalNotIn2b = sum("notIn2b");
  const totalNotInBooks = sum("notInBooks");

  return (
    <Layout
      inputs={
        <>
          {HEADS.map((h) => (
            <div key={h.key} className="space-y-3 border-t border-line pt-4 first:border-0 first:pt-0">
              <p className="text-xs font-medium tracking-[0.18em] text-ink uppercase">{h.label}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <NumberField label="ITC as per books (₹)" value={data[h.key].books} onChange={set(h.key, "books")} />
                <NumberField label="ITC as per GSTR-2B (₹)" value={data[h.key].gstr2b} onChange={set(h.key, "gstr2b")} />
                <NumberField label="Blocked u/s 17(5) (₹)" value={data[h.key].blocked} onChange={set(h.key, "blocked")} />
                <NumberField label="Rule 42 / 43 reversal (₹)" value={data[h.key].r42} onChange={set(h.key, "r42")} />
                <NumberField label="Rule 37 - unpaid over 180 days (₹)" value={data[h.key].r37} onChange={set(h.key, "r37")} />
              </div>
            </div>
          ))}
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Eligible ITC claimable" value={inr(totalEligible)} />
            <Stat label="In books, not in 2B" value={inr(totalNotIn2b)} />
            <Stat label="In 2B, not in books" value={inr(totalNotInBooks)} />
          </div>
          <Table
            head={["Head", "Books", "GSTR-2B", "Lower of two", "Blocked", "Reversals", "Eligible", "Mismatch"]}
            rows={[
              ...res.map((r) => [
                r.label,
                inr(r.books),
                inr(r.gstr2b),
                inr(r.lower),
                inr(r.blocked),
                inr(r.reversals),
                inr(r.eligible),
                inr(r.books - r.gstr2b),
              ]),
              [
                "Total",
                inr(sum("books")),
                inr(sum("gstr2b")),
                inr(sum("lower")),
                inr(sum("blocked")),
                inr(sum("reversals")),
                inr(totalEligible),
                inr(sum("books") - sum("gstr2b")),
              ],
            ]}
          />
          <Workings
            lines={res.map(
              (r) =>
                `${r.label}: min(${inr(r.books)}, ${inr(r.gstr2b)}) − ${inr(r.blocked)} − ${inr(r.reversals)} = ${inr(r.eligible)}`,
            )}
          />
          <Note>
            ITC is restricted to invoices reflected in GSTR-2B (s.16(2)(aa) and Rule 36(4)), so the lower of books and
            2B is taken before deducting blocked credit and reversals. This assumes blocked credit and reversals relate
            to invoices that appear in both. A positive mismatch (books higher) is credit to follow up with suppliers -
            it can be claimed once they report it in GSTR-1, within the s.16(4) time limit. A negative mismatch (2B
            higher) means invoices to check and book, or credit not belonging to you. Rule 37 reversal is re-claimable
            once the supplier is paid. Reconcile invoice-wise before filing GSTR-3B.
          </Note>
        </>
      }
    />
  );
}
