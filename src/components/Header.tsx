"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { firm, nav } from "@/lib/content";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${firm.name} - home`}>
      <span
        className={`grid h-10 w-10 place-items-center font-serif text-lg ${
          light ? "bg-white text-ink" : "bg-ink text-white"
        }`}
      >
        AS
      </span>
      <span className="leading-tight">
        <span className={`block font-serif text-lg ${light ? "text-white" : "text-ink"}`}>{firm.name}</span>
        <span className={`block text-[10px] tracking-[0.2em] uppercase ${light ? "text-mist" : "text-muted"}`}>
          Chartered Accountants
        </span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="hidden bg-ink text-[12px] text-mist sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2">
          <span>{firm.tagline}</span>
          <span>ICAI Membership No. {firm.icaiNo}</span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b-2 py-1 text-sm transition-colors ${
                  active ? "border-brass text-ink" : "border-transparent text-body hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/contact" className="bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-soft">
            Enquire
          </Link>
        </nav>
        <button
          type="button"
          className="p-2 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-white lg:hidden" aria-label="Mobile">
          <ul className="px-5 py-3">
            {[...nav, { href: "/contact", label: "Enquire" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-3.5 text-ink last:border-0"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
