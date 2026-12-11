"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { firm, nav, resources } from "@/lib/content";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${firm.name} - home`}>
      {/* ICAI CA India logo - must be shown unaltered, so it sits on white in the dark footer. */}
      <span className={`shrink-0 ${light ? "rounded-md bg-white p-1.5" : ""}`}>
        <Image src="/ca-india-logo.png" alt="CA India" width={1081} height={804} className="h-10 w-auto" />
      </span>
      <span className="leading-tight">
        <span className={`block font-serif text-xl font-semibold ${light ? "text-white" : "text-ink"}`}>{firm.name}</span>
        <span className={`block text-[10px] tracking-[0.2em] uppercase ${light ? "text-mist" : "text-muted"}`}>
          {firm.tagline}
        </span>
      </span>
    </Link>
  );
}

function ResourcesMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = resources.some((r) => pathname.startsWith(r.href));

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1 border-b-2 py-1 text-sm transition-colors ${
          active ? "border-brass text-ink" : "border-transparent text-body hover:text-ink"
        }`}
      >
        Resources
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d={open ? "M3 7.5l3-3 3 3" : "M3 4.5l3 3 3-3"} />
        </svg>
      </button>
      {open && (
        <div className="absolute top-full right-0 mt-3 w-72 border border-line bg-white shadow-lg">
          {resources.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line px-5 py-3.5 last:border-0 hover:bg-haze"
            >
              <span className="block text-sm text-ink">{r.label}</span>
              <span className="block text-xs text-muted">{r.note}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur print:static">
      <div className="hidden border-b border-line bg-paper text-[13px] text-muted sm:block print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2">
          <span>{firm.tagline}</span>
          <span>
            {firm.frn && `FRN ${firm.frn} · `}ICAI Membership No. {firm.icaiNo}
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex print:hidden" aria-label="Main">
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
          <ResourcesMenu pathname={pathname} />
          <Link href="/contact" className="rounded-md bg-royal px-6 py-3 text-[15px] font-semibold text-white hover:bg-royal-dark">
            Contact
          </Link>
        </nav>
        <button
          type="button"
          className="p-2 text-ink lg:hidden print:hidden"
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
        <nav id="mobile-nav" className="max-h-[80vh] overflow-y-auto border-t border-line bg-white lg:hidden" aria-label="Mobile">
          <ul className="px-5 py-3">
            {[...nav, ...resources, { href: "/contact", label: "Contact" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-3.5 text-ink"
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
