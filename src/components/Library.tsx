"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import {
  AUTHORITIES,
  FINANCIAL_YEARS,
  INSIGHT_CATEGORIES,
  KNOWLEDGE_CATEGORIES,
  formatIsoDate,
  type Insight,
  type KnowledgeArticle,
  type RegulatoryUpdate,
} from "@/content/library";

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="border border-line bg-white px-8 py-16 text-center">
      <p className="font-serif text-2xl text-ink">{title}</p>
      <p className="mx-auto mt-3 max-w-lg">{body}</p>
    </div>
  );
}

function Chips<T extends string>({
  options,
  value,
  onChange,
  allLabel = "All",
}: {
  options: readonly T[];
  value: T | "All";
  onChange: (v: T | "All") => void;
  allLabel?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group">
      {(["All", ...options] as (T | "All")[]).map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`border px-3.5 py-1.5 text-sm transition-colors ${
            value === o ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
          }`}
        >
          {o === "All" ? allLabel : o}
        </button>
      ))}
    </div>
  );
}

function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-10 space-y-4 border-b border-line pb-8">{children}</div>;
}

export function KnowledgeList({ articles }: { articles: KnowledgeArticle[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof KNOWLEDGE_CATEGORIES)[number] | "All">("All");
  const [fy, setFy] = useState<string>("All");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return articles
      .filter((a) => cat === "All" || a.category === cat)
      .filter((a) => fy === "All" || a.fy === fy)
      .filter(
        (a) =>
          !needle ||
          [a.title, a.summary, a.category, a.fy, ...a.references].some((s) => s.toLowerCase().includes(needle)),
      )
      .sort((a, b) => b.updated.localeCompare(a.updated));
  }, [articles, q, cat, fy]);

  return (
    <>
      <Toolbar>
        <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
          <input
            type="search"
            className="field"
            placeholder="Search by Act, section, notification, circular or topic"
            aria-label="Search the library"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select className="field" aria-label="Financial year" value={fy} onChange={(e) => setFy(e.target.value)}>
            <option value="All">All financial years</option>
            {FINANCIAL_YEARS.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>
        <Chips options={KNOWLEDGE_CATEGORIES} value={cat} onChange={setCat} allLabel="All categories" />
      </Toolbar>
      {list.length === 0 ? (
        articles.length === 0 ? (
          <EmptyState
            title="The library is under editorial review"
            body="Articles appear here once verified against the official source and approved by a reviewer."
          />
        ) : (
          <EmptyState title="No matching articles" body="Try a different search term, category or financial year." />
        )
      ) : (
        <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
          {list.map((a) => (
            <li key={a.slug} className="bg-white">
              <Link href={`/knowledge-centre/${a.slug}`} className="block h-full p-7 hover:bg-haze">
                <p className="text-[11px] tracking-[0.14em] text-muted uppercase">
                  {a.category} · {a.fy} · {a.kind}
                </p>
                <p className="mt-3 font-serif text-2xl text-ink">{a.title}</p>
                <p className="mt-2 text-[15px]">{a.summary}</p>
                <p className="mt-4 text-xs text-muted">Last updated {formatIsoDate(a.updated)}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function InsightList({ items }: { items: Insight[] }) {
  const [cat, setCat] = useState<(typeof INSIGHT_CATEGORIES)[number] | "All">("All");
  const list = items
    .filter((i) => cat === "All" || i.category === cat)
    .sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <Toolbar>
        <Chips options={INSIGHT_CATEGORIES} value={cat} onChange={setCat} allLabel="All categories" />
      </Toolbar>
      {list.length === 0 ? (
        <EmptyState
          title="Articles are under editorial review"
          body="Content is published only after verification against the official source and approval by a reviewer."
        />
      ) : (
        <ul className="divide-y divide-line border-y border-ink">
          {list.map((i) => (
            <li key={i.slug}>
              <Link href={`/insights/${i.slug}`} className="grid gap-4 py-8 hover:bg-white sm:grid-cols-[180px_1fr]">
                <div className="text-sm text-muted">
                  <p className="text-[11px] tracking-[0.14em] text-ink uppercase">{i.category}</p>
                  <p className="mt-1">{formatIsoDate(i.published)}</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-ink">{i.title}</p>
                  <p className="mt-2 max-w-3xl">{i.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function UpdatesList({ items, limit }: { items: RegulatoryUpdate[]; limit?: number }) {
  const [auth, setAuth] = useState<(typeof AUTHORITIES)[number] | "All">("All");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const current = items.filter((u) => (u.status ?? "current") === "current");
  let list = current
    .filter((u) => auth === "All" || u.authority === auth)
    .filter((u) => (!from || u.published >= from) && (!to || u.published <= to))
    .sort((a, b) => b.published.localeCompare(a.published));
  if (limit) list = list.slice(0, limit);

  return (
    <>
      {!limit && (
        <Toolbar>
          <Chips options={AUTHORITIES} value={auth} onChange={setAuth} />
          <div className="flex flex-wrap gap-4">
            <label className="block">
              <span className="label">From</span>
              <input type="date" className="field" value={from} onChange={(e) => setFrom(e.target.value)} />
            </label>
            <label className="block">
              <span className="label">To</span>
              <input type="date" className="field" value={to} onChange={(e) => setTo(e.target.value)} />
            </label>
          </div>
        </Toolbar>
      )}
      {list.length === 0 ? (
        current.length === 0 ? (
          <EmptyState
            title="Updates are under editorial review"
            body="New notifications and circulars appear here once verified against the official source."
          />
        ) : (
          <EmptyState title="No updates match these filters" body="Try another authority or date range." />
        )
      ) : (
        <ul className="divide-y divide-line border-y border-ink">
          {list.map((u) => (
            <li key={u.id} className="grid gap-4 py-7 sm:grid-cols-[150px_1fr]">
              <div>
                <span className="bg-mist px-2.5 py-1 text-xs font-medium text-ink">{u.authority}</span>
              </div>
              <div>
                <p className="font-serif text-2xl text-ink">{u.title}</p>
                <p className="mt-1 text-sm text-muted">{u.reference}</p>
                <p className="mt-3 max-w-3xl">{u.summary}</p>
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                  <span>Published {formatIsoDate(u.published)}</span>
                  {u.effective && <span>Effective {formatIsoDate(u.effective)}</span>}
                  <a href={u.source.url} target="_blank" rel="noopener noreferrer" className="text-ink underline">
                    {u.source.label} ↗
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
