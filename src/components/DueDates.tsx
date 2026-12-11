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
            <span className="t-label text-ink">{d.category}</span>
            <span className="t-card text-lg">{formatDate(d.date)}</span>
            <span className="t-body col-span-2 sm:col-span-1">{d.title}</span>
            <span className={`t-label col-span-2 w-fit px-2.5 py-1 sm:col-span-1 ${soon ? "rounded bg-royal text-white" : "rounded bg-haze text-ink"}`}>
              {rel}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Colour per category, used on filters, month dots and rows. */
const TONE: Record<DueCategory, { dot: string; badge: string }> = {
  GST: { dot: "bg-[#455b99]", badge: "bg-[#455b99]/10 text-[#364a82]" },
  "TDS / TCS": { dot: "bg-[#b7791f]", badge: "bg-[#b7791f]/12 text-[#865712]" },
  "Income Tax": { dot: "bg-[#1f7a63]", badge: "bg-[#1f7a63]/10 text-[#17604e]" },
  "PF / ESI": { dot: "bg-[#7a4a8c]", badge: "bg-[#7a4a8c]/10 text-[#623a72]" },
  "Company / LLP": { dot: "bg-[#a8483f]", badge: "bg-[#a8483f]/10 text-[#893a33]" },
};

const monthKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}`;

function groupBy(list: DueDate[], key: (d: Date) => string) {
  const map = new Map<string, DueDate[]>();
  for (const d of list) map.set(key(d.date), [...(map.get(key(d.date)) ?? []), d]);
  return [...map.entries()];
}

const CalendarPlus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
  </svg>
);

/** Twelve-month calendar: next dates, a month picker, category filter and add-to-calendar. */
export function FullCalendar() {
  const today = useToday();
  const [filter, setFilter] = useState<DueCategory | "All">("All");
  const [picked, setPicked] = useState<string | null>(null);
  if (!today) return <Skeleton />;

  const all = upcomingDueDates(today, 11);
  const items = all.filter((d) => filter === "All" || d.category === filter);
  const months = Array.from({ length: 12 }, (_, i) => new Date(today.getFullYear(), today.getMonth() + i, 1));
  const inMonth = (m: Date) => items.filter((d) => monthKey(d.date) === monthKey(m));

  // Until a month is picked, show the first one that has a date for the chosen category.
  const fallback = months.findIndex((m) => inMonth(m).length > 0);
  const chosen = months.findIndex((m) => monthKey(m) === picked);
  const index = chosen >= 0 ? chosen : Math.max(fallback, 0);
  const month = months[index];
  const days = groupBy(inMonth(month), (d) => String(d.getDate()));
  const nextTime = items[0]?.date.getTime();
  const upNext = groupBy(items, (d) => d.toDateString()).slice(0, 3);

  const showMonth = (d: Date) => setPicked(monthKey(d));

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {(["All", ...DUE_CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => {
              setFilter(c);
              setPicked(null);
            }}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              filter === c
                ? "border-[#1b2340] bg-[#1b2340] text-white"
                : "border-line bg-white text-ink hover:border-royal hover:text-royal"
            }`}
          >
            {c !== "All" && <span className={`size-2 rounded-full ${TONE[c].dot}`} aria-hidden />}
            {c === "All" ? "All filings" : c}
          </button>
        ))}
      </div>

      <h2 className="t-label mb-3 text-brass-dark">Coming up</h2>
      <ul className="mb-12 grid gap-4 md:grid-cols-3">
        {upNext.map(([key, list], i) => (
          <li key={key}>
            <button
              type="button"
              onClick={() => showMonth(list[0].date)}
              className={`flex h-full w-full flex-col rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ink/10 motion-reduce:hover:translate-y-0 ${
                i === 0
                  ? "border-[#c9a96a]/50 bg-gradient-to-br from-[#101629] via-[#1b2340] to-[#2a3763] text-mist"
                  : "border-line bg-white"
              }`}
            >
              <span className="flex w-full items-center justify-between gap-3">
                <span className={`font-serif text-2xl font-semibold ${i === 0 ? "text-white" : "text-ink"}`}>
                  {list[0].date.getDate()} {MONTH_NAMES[list[0].date.getMonth()]}
                </span>
                <span
                  className={`t-label rounded-full px-3 py-1 whitespace-nowrap ${
                    i === 0 ? "bg-gradient-to-r from-[#c9a96a] to-[#ecdcb4] text-[#101629]" : "bg-haze text-ink"
                  }`}
                >
                  {relativeDays(list[0].date, today)}
                </span>
              </span>
              <span className="mt-4 block space-y-2">
                {list.slice(0, 2).map((d) => (
                  <span key={d.title} className="flex gap-2.5 text-sm leading-snug">
                    <span className={`mt-1.5 size-2 shrink-0 rounded-full ${i === 0 ? "bg-[#ecdcb4]" : TONE[d.category].dot}`} aria-hidden />
                    {d.title}
                  </span>
                ))}
                {list.length > 2 && <span className="t-meta block pl-[1.125rem] text-inherit opacity-70">+ {list.length - 2} more</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_20px_50px_-30px_rgb(27_35_64/0.45)]">
        <div className="on-dark bg-gradient-to-r from-[#101629] via-[#1b2340] to-[#2a3763] p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="t-sub" aria-live="polite">
              {MONTH_NAMES[month.getMonth()]} {month.getFullYear()}
            </h2>
            <div className="flex gap-2">
              {([[-1, "Previous month", "←"], [1, "Next month", "→"]] as const).map(([step, name, arrow]) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  disabled={!months[index + step]}
                  onClick={() => showMonth(months[index + step])}
                  className="grid size-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-[#ecdcb4] hover:text-[#ecdcb4] disabled:pointer-events-none disabled:opacity-30"
                >
                  {arrow}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12" role="group" aria-label="Choose a month">
            {months.map((m, i) => (
              <button
                key={monthKey(m)}
                type="button"
                aria-pressed={i === index}
                aria-label={`${MONTH_NAMES[m.getMonth()]} ${m.getFullYear()}, ${inMonth(m).length} dates`}
                onClick={() => showMonth(m)}
                className={`rounded-xl border py-2 text-center transition-colors ${
                  i === index
                    ? "border-transparent bg-gradient-to-b from-[#ecdcb4] to-[#c9a96a] text-[#101629]"
                    : "border-white/10 bg-white/5 text-mist hover:border-[#ecdcb4]/60"
                }`}
              >
                <span className="block text-sm font-semibold">{MONTH_NAMES[m.getMonth()].slice(0, 3)}</span>
                <span className="block text-[11px] opacity-70">{m.getFullYear()}</span>
              </button>
            ))}
          </div>
        </div>

        {days.length === 0 ? (
          <p className="t-body px-6 py-14 text-center">No {filter === "All" ? "" : `${filter} `}dates in this month.</p>
        ) : (
          <ol key={`${monthKey(month)}-${filter}`} className="panel-in divide-y divide-line">
            {days.map(([day, list]) => {
              const date = list[0].date;
              const isNext = date.getTime() === nextTime;
              return (
                <li key={day} className={`flex gap-4 p-4 sm:gap-6 sm:p-6 ${isNext ? "bg-[#faf5e8]" : ""}`}>
                  <div className="w-14 shrink-0 self-start overflow-hidden rounded-xl border border-line bg-white text-center shadow-sm sm:w-16">
                    <span className={`block py-1 text-[11px] font-semibold tracking-widest text-white ${isNext ? "bg-brass-dark" : "bg-[#1b2340]"}`}>
                      {weekday(date)}
                    </span>
                    <span className="block py-2 font-serif text-2xl leading-none font-semibold text-ink sm:text-3xl">
                      {date.getDate()}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    {isNext && <p className="t-label mb-1 text-brass-dark">Next due · {relativeDays(date, today)}</p>}
                    <ul className="divide-y divide-line/70">
                      {list.map((d) => (
                        <li key={d.title} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
                          <div className="min-w-0 flex-1 sm:flex sm:items-start sm:gap-4">
                            <span className={`mb-1.5 inline-block rounded-md px-2 py-1 text-xs font-semibold sm:mb-0 sm:w-28 sm:shrink-0 sm:text-center ${TONE[d.category].badge}`}>
                              {d.category}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[15px] leading-relaxed font-medium text-ink">
                                {d.title}
                                {d.revised && <span className="t-label ml-2 rounded bg-brass px-2 py-0.5 text-white">Revised</span>}
                              </p>
                              {d.note && <p className="t-meta mt-0.5">{d.note}</p>}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => downloadIcs(d)}
                            aria-label={`Add to calendar: ${d.title}`}
                            className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-white p-2.5 text-sm font-semibold text-royal transition-colors hover:border-royal hover:bg-royal hover:text-white md:px-4 md:py-2"
                          >
                            <CalendarPlus />
                            <span className="hidden md:inline">Add to calendar</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </>
  );
}
