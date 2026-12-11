"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { firm, nav, resources } from "@/lib/content";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${firm.name} - home`}>
      {/* ICAI CA India logo - must be shown unaltered, so it sits on solid white on the dark bar and footer. */}
      <span className={`shrink-0 ${light ? "rounded-xl bg-white p-1" : ""}`}>
        <Image src="/ca-india-logo.png" alt="CA India" width={1081} height={804} className="h-9 w-auto sm:h-10" />
      </span>
      <span className="leading-tight">
        <span className={`block font-serif text-lg font-semibold whitespace-nowrap sm:text-xl ${light ? "text-white" : "text-ink"}`}>{firm.name}</span>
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
          active ? "border-[#e6d3a8] text-white" : "border-transparent text-mist/85 hover:text-white"
        }`}
      >
        Resources
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d={open ? "M3 7.5l3-3 3 3" : "M3 4.5l3 3 3-3"} />
        </svg>
      </button>
      {open && (
        <div className="absolute top-full right-0 mt-5 w-72 overflow-hidden rounded-2xl border border-line bg-white shadow-xl">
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
    <>
      {/* Firm numbers: scrolls away with the page, leaving only the floating bar. */}
      <div className="hidden bg-[#101629] text-[13px] text-mist/80 sm:block print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2">
          <span>{firm.tagline}</span>
          <span>
            {firm.frn && `FRN ${firm.frn} · `}ICAI Membership No. {firm.icaiNo}
          </span>
        </div>
      </div>

      {/* Floating navy glass bar. Its height (5rem) is what the .under-nav banners slide beneath. */}
      <header className="sticky top-0 z-40 h-20 px-3 pt-3 sm:px-5 print:static">
        <div className="relative mx-auto max-w-7xl">
          <div className="flex h-[4.25rem] items-center justify-between rounded-full border border-[#e6d3a8]/45 bg-gradient-to-r from-[#101629]/95 via-[#1b2340]/95 to-[#2a3763]/95 pr-3 pl-4 shadow-xl shadow-black/25 backdrop-blur-xl sm:pl-5">
            <Logo light />
            <nav className="hidden items-center gap-7 lg:flex print:hidden" aria-label="Main">
              {nav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b-2 py-1 text-sm transition-colors ${
                      active ? "border-[#e6d3a8] text-white" : "border-transparent text-mist/85 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <ResourcesMenu pathname={pathname} />
              <Link
                href="/contact"
                className="rounded-full bg-gradient-to-r from-[#ecdcb4] to-[#c9a96a] px-6 py-2.5 text-[15px] font-semibold text-[#141a2e] shadow-lg shadow-black/20 transition hover:brightness-110"
              >
                Contact
              </Link>
            </nav>
            <button
              type="button"
              className="rounded-full p-2 text-white lg:hidden print:hidden"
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
            <nav
              id="mobile-nav"
              data-lenis-prevent
              className="absolute inset-x-0 top-full mt-2 max-h-[75vh] overflow-y-auto rounded-3xl border border-[#e6d3a8]/45 bg-[#1b2340]/[0.97] shadow-2xl backdrop-blur-xl lg:hidden"
              aria-label="Mobile"
            >
              <ul className="px-6 py-2">
                {[...nav, ...resources, { href: "/contact", label: "Contact" }].map((item) => (
                  <li key={item.href} className="border-b border-white/10 last:border-0">
                    <Link href={item.href} onClick={() => setOpen(false)} className="block py-3.5 text-mist hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
