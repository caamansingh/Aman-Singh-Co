"use client";

import { useEffect, useState } from "react";
import { formatDate, relativeDays, upcomingDueDates, type DueDate } from "@/lib/calendar";

/** Rendered on the client so the dates are always relative to today. */
export default function DueDates({ limit, compact = false }: { limit?: number; compact?: boolean }) {
  const [state, setState] = useState<{ today: Date; items: DueDate[] } | null>(null);

  useEffect(() => {
    const today = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the date is only known on the client
    setState({ today, items: upcomingDueDates(today, compact ? 2 : 4) });
  }, [compact]);

  if (!state) {
    return <div className="h-48 animate-pulse bg-haze" aria-hidden />;
  }

  const items = limit ? state.items.slice(0, limit) : state.items;

  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((d, i) => {
        const rel = relativeDays(d.date, state.today);
        const soon = rel === "Today" || rel === "Tomorrow";
        return (
          <li key={i} className="grid grid-cols-[88px_1fr] gap-4 py-4 sm:grid-cols-[110px_140px_1fr_auto] sm:items-center">
            <span className="text-[11px] font-medium tracking-[0.16em] text-ink uppercase">{d.category}</span>
            <span className="font-serif text-lg text-ink sm:order-none">{formatDate(d.date)}</span>
            <span className="col-span-2 text-sm sm:col-span-1">{d.title}</span>
            <span
              className={`col-span-2 w-fit px-2.5 py-1 text-xs sm:col-span-1 ${
                soon ? "bg-ink text-white" : "bg-mist text-ink"
              }`}
            >
              {rel}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
