import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-5 inline-block border-b pb-1.5 text-[11px] font-medium tracking-[0.18em] uppercase ${
        light ? "border-brass text-mist" : "border-ink text-ink"
      }`}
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
        <h2 className="font-serif text-4xl leading-[1.1] sm:text-5xl">{title}</h2>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed">{intro}</p>}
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
      className={`group inline-flex items-center gap-2 text-sm font-medium ${light ? "text-white" : "text-ink"}`}
    >
      <span className="border-b border-current pb-0.5">{children}</span>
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
  variant?: "primary" | "secondary" | "light";
}) {
  const styles = {
    primary: "bg-ink text-white hover:bg-ink-soft",
    secondary: "border border-ink text-ink hover:bg-ink hover:text-white",
    light: "bg-white text-ink hover:bg-mist",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium tracking-wide transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <section className="border-b border-line bg-white">
      <Container className="py-20 sm:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl font-serif text-5xl leading-[1.05] sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>}
      </Container>
    </section>
  );
}

export function CtaBand({ title, label = "Send an enquiry" }: { title: string; label?: string }) {
  return (
    <section className="bg-ink">
      <Container className="flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-center md:justify-between">
        <div>
          <Eyebrow light>Consultation enquiry</Eyebrow>
          <h2 className="max-w-2xl font-serif text-4xl leading-tight !text-white sm:text-5xl">{title}</h2>
        </div>
        <Button href="/contact" variant="light">
          {label} <span aria-hidden>→</span>
        </Button>
      </Container>
    </section>
  );
}

export const pad = (n: number) => String(n).padStart(2, "0");
