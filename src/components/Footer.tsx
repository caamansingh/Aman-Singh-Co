import Link from "next/link";
import type { ReactNode } from "react";
import { firm, nav, resources } from "@/lib/content";
import { NextDueDate, Spotlight } from "./FooterExtras";
import { Logo } from "./Header";

const registrations = [
  { label: "Firm Reg. No.", value: firm.frn },
  { label: "Membership No.", value: firm.icaiNo },
].filter((r) => r.value);

const contacts: { label: string; value: string; href?: string; icon: ReactNode }[] = [
  {
    label: "Office",
    value: firm.address,
    icon: (
      <>
        <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  {
    label: "Email",
    value: firm.email,
    href: `mailto:${firm.email}`,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
  },
  {
    label: "Phone",
    value: firm.phone,
    href: `tel:${firm.phone.replace(/[^+\d]/g, "")}`,
    icon: <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z" />,
  },
  {
    label: "LinkedIn",
    value: firm.principal,
    href: firm.linkedin,
    icon: <path d="M4 4h16v16H4zM8 11v5M8 8v.01M12 16v-5M12 13a2 2 0 0 1 4 0v3" />,
  },
];

function LinkColumn({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="t-label mb-4 text-champagne">{title}</h3>
      <ul className="space-y-2.5 text-sm">
        {items.map((n) => (
          <li key={n.href}>
            <Link href={n.href} className="group inline-flex items-center transition-colors hover:text-white">
              <span aria-hidden className="h-px w-0 bg-champagne transition-all group-hover:mr-2 group-hover:w-4" />
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <Spotlight>
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <NextDueDate />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo light />
          <p className="mt-6 text-sm text-mist/80">
            {firm.principal}, {firm.principalTitle}
          </p>
          <dl className="mt-5 flex flex-wrap gap-3">
            {registrations.map((r) => (
              <div key={r.label} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                <dt className="t-label text-mist/70">{r.label}</dt>
                <dd className="mt-1 font-mono text-lg tracking-wider text-white">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-2">
          <LinkColumn title="The firm" items={nav} />
        </div>
        <div className="lg:col-span-2">
          <LinkColumn title="Resources" items={resources} />
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <h3 className="t-label mb-4 text-champagne">Contact</h3>
          <ul className="space-y-3">
            {contacts.map((c) => {
              const card = "flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4";
              const body = (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-champagne transition-colors group-hover:bg-champagne group-hover:text-ink">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {c.icon}
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="t-label block text-mist/70">{c.label}</span>
                    <span className="mt-0.5 block text-sm break-words text-white">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.href.startsWith("https://") && { target: "_blank", rel: "noopener noreferrer" })}
                      className={`group ${card} transition hover:-translate-y-0.5 hover:border-champagne motion-reduce:hover:translate-y-0`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={card}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-mist/70 sm:flex-row sm:justify-between sm:px-8">
          <p>
            © 2026 {firm.name}. Information on this site is general in nature and is not
            professional advice.
          </p>
          <p className="flex gap-5 sm:pr-16">
            <Link href="/disclaimer" className="hover:text-white">
              Disclaimer
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </Spotlight>
  );
}
