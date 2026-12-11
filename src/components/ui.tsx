import Link from "next/link";
import type { ReactNode } from "react";
import { HeroBackdrop } from "./decor";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`t-label mb-4 block text-[13px] ${light ? "text-champagne" : "text-royal"}`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="t-section">{title}</h2>
        <span aria-hidden className="gold-rule mt-4 block" />
        {intro && <p className="t-lead mt-5 max-w-2xl">{intro}</p>}
      </div>
      {action && (
        <div className="md:col-span-4 md:text-right">
          <ArrowLink href={action.href}>{action.label}</ArrowLink>
        </div>
      )}
    </div>
  );
}

export function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-semibold ${light ? "text-white" : "text-royal"}`}
    >
      <span>{children}</span>
      <span aria-hidden className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "accent" | "outline-light";
}) {
  const styles = {
    primary: "bg-royal text-white hover:bg-royal-dark",
    secondary: "border border-royal bg-white text-royal hover:bg-royal hover:text-white",
    light: "bg-white text-royal hover:bg-mist",
    accent: "bg-royal text-white hover:bg-royal-dark",
    "outline-light": "bg-white text-royal hover:bg-mist",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-md px-7 py-3.5 text-[15px] font-semibold transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <section className="on-dark hero-bg relative overflow-hidden">
      <HeroBackdrop />
      <Container className="relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-mist/60 print:hidden">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="text-mist">{title}</span>
        </nav>
        <p className="t-label flex items-center gap-3 text-champagne">
          <span aria-hidden className="h-px w-10 shrink-0 bg-champagne" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-[2.25rem] leading-[1.1] font-semibold text-white sm:text-5xl">
          {title}
        </h1>
        {intro && <p className="t-lead mt-5 max-w-2xl">{intro}</p>}
      </Container>
    </section>
  );
}

export const pad = (n: number) => String(n).padStart(2, "0");
