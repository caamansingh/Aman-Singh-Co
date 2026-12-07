"use client";

import { useEffect, useState } from "react";
import {
  DUE_CATEGORIES,
  MONTH_NAMES,
  formatDate,
  icsFor,
  relativeDays,
  upcomingDueDates,
  weekday,
  type DueCategory,
  type DueDate,
} from "@/lib/calendar";

function useToday() {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the date is only known on the client
    setToday(new Date());
  }, []);
  return today;
}

function downloadIcs(d: DueDate) {
  const blob = new Blob([icsFor(d)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${d.title.replace(/[^\w]+/g, "-").slice(0, 50)}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const Skeleton = () => <div className="h-48 animate-pulse bg-haze" aria-hidden />;

/** Compact list of the next few dates (home page). */
export default function DueDates({ limit = 6 }: { limit?: number }) {
  const today = useToday();
  if (!today) return <Skeleton />;
  const items = upcomingDueDates(today, 2).slice(0, limit);

  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((d, i) => {
        const rel = relativeDays(d.date, today);
        const soon = rel === "Today" || rel === "Tomorrow";
        return (
          <li key={i} className="grid grid-cols-[88px_1fr] gap-4 py-4 sm:grid-cols-[110px_120px_1fr_auto] sm:items-center">
            <span className="text-[11px] font-medium tracking-[0.12em] text-ink uppercase">{d.category}</span>
            <span className="font-serif text-lg text-ink">{formatDate(d.date)}</span>
            <span className="col-span-2 text-sm sm:col-span-1">{d.title}</span>
            <span className={`col-span-2 w-fit px-2.5 py-1 text-xs sm:col-span-1 ${soon ? "bg-ink text-white" : "bg-mist text-ink"}`}>
              {rel}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Full twelve-month calendar with category filter and add-to-calendar. */
export function FullCalendar() {
  const today = useToday();
  const [filter, setFilter] = useState<DueCategory | "All">("All");
  if (!today) return <Skeleton />;

  const items = upcomingDueDates(today, 11).filter((d) => filter === "All" || d.category === filter);
  const firstUpcoming = items[0];
  const byMonth = new Map<string, DueDate[]>();
  for (const d of items) {
    const key = `${d.date.getFullYear()}-${d.date.getMonth()}`;
    byMonth.set(key, [...(byMonth.get(key) ?? []), d]);
  }

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {(["All", ...DUE_CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`border px-4 py-2 text-sm transition-colors ${
              filter === c ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {[...byMonth.entries()].map(([key, list]) => {
        const [y, m] = key.split("-").map(Number);
        return (
          <section key={key} className="mb-12 grid gap-6 lg:grid-cols-12">
            <h2 className="font-serif text-3xl lg:col-span-3">
              {MONTH_NAMES[m]} <span className="block text-lg text-muted">{y}</span>
            </h2>
            <ul className="divide-y divide-line border-y border-ink lg:col-span-9">
              {list.map((d, i) => (
                <li key={i} className="grid grid-cols-[64px_1fr] gap-4 py-4 sm:grid-cols-[64px_120px_1fr_auto] sm:items-center">
                  <div className="text-center">
                    <span className="block font-serif text-3xl leading-none text-ink">{String(d.date.getDate()).padStart(2, "0")}</span>
                    <span className="text-[10px] tracking-[0.14em] text-muted">{weekday(d.date)}</span>
                  </div>
                  <span className="hidden text-[11px] font-medium tracking-[0.12em] text-ink uppercase sm:block">{d.category}</span>
                  <div>
                    <span className="mb-1 block text-[11px] font-medium tracking-[0.12em] text-ink uppercase sm:hidden">{d.category}</span>
                    <p className="text-ink">
                      {d.title}
                      {d === firstUpcoming && <span className="ml-2 bg-ink px-2 py-0.5 text-[10px] tracking-wider text-white">NEXT</span>}
                      {d.revised && <span className="ml-2 bg-brass px-2 py-0.5 text-[10px] tracking-wider text-white">REVISED</span>}
                    </p>
                    {d.note && <p className="mt-1 text-sm text-muted">{d.note}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadIcs(d)}
                    className="col-start-2 w-fit text-sm text-ink underline-offset-4 hover:underline sm:col-start-auto"
                  >
                    Add to calendar
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
