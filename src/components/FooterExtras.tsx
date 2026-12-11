"use client";

import Link from "next/link";
import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import { formatDate, relativeDays, upcomingDueDates } from "@/lib/calendar";

/** Footer shell with a soft light that follows the mouse. */
export function Spotlight({ children }: { children: ReactNode }) {
  function move(e: PointerEvent<HTMLElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  }
  return (
    <footer onPointerMove={move} className="group/footer on-dark relative isolate overflow-hidden bg-[#0e1830] text-mist print:hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/footer:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(187 169 142 / 0.13), transparent 70%)" }}
      />
      <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-champagne to-transparent" />
      {children}
    </footer>
  );
}

/** Live strip showing the next statutory due date. */
export function NextDueDate() {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the date is only known on the client
    setToday(new Date());
  }, []);
  const next = today ? upcomingDueDates(today, 2)[0] : undefined;

  return (
    <Link
      href="/compliance-calendar"
      className="group flex min-h-20 flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:border-champagne"
    >
      <span className="flex items-center gap-3">
        <span aria-hidden className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-champagne" />
        </span>
        <span className="t-label text-champagne">Next due date</span>
      </span>
      {today && next && (
        <>
          <span className="font-semibold text-white">{formatDate(next.date)}</span>
          <span className="text-sm">{next.title}</span>
          <span className="t-label rounded bg-white px-2.5 py-1 text-ink">{relativeDays(next.date, today)}</span>
        </>
      )}
      <span className="ml-auto text-sm font-semibold text-white">
        Full calendar <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
