import Link from "next/link";
import type { ReactNode } from "react";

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
    <section className="on-dark bg-ink">
      <Container className="py-20 sm:py-24">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="t-page max-w-4xl">{title}</h1>
        {intro && <p className="t-lead mt-6 max-w-2xl">{intro}</p>}
      </Container>
    </section>
  );
}

export function CtaBand({ title, label = "Send an enquiry" }: { title: string; label?: string }) {
  return (
    <section className="on-dark bg-ink">
      <Container className="flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-center md:justify-between">
        <div>
          <Eyebrow light>Consultation enquiry</Eyebrow>
          <h2 className="t-section max-w-2xl">{title}</h2>
        </div>
        <Button href="/contact" variant="accent">
          {label} <span aria-hidden>→</span>
        </Button>
      </Container>
    </section>
  );
}

export const pad = (n: number) => String(n).padStart(2, "0");
