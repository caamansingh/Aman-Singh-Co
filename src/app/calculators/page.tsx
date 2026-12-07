import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { calcGroups, calculators } from "@/lib/calculators";

export const metadata: Metadata = { title: "Tax & Financial Calculators" };

export default function CalculatorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Calculator centre"
        title="Calculators with the workings, rates and assumptions in plain view."
        intro="Common tax and business calculators, and industry-specific tools for the gems and jewellery trade."
      />
      <section>
        <Container className="py-16">
          {calcGroups.map((group) => {
            const list = calculators.filter((c) => c.group === group);
            return (
              <div key={group} className="mb-16 last:mb-0">
                <div className="mb-6 flex items-baseline justify-between border-b border-ink pb-3">
                  <h2 className="font-serif text-3xl">{group}</h2>
                  <span className="text-sm text-muted">{list.length} tools</span>
                </div>
                <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((c) => (
                    <li key={c.title} className="bg-white">
                      {c.slug ? (
                        <Link href={`/calculators/${c.slug}`} className="group flex h-full flex-col p-6 hover:bg-haze">
                          <p className="font-serif text-xl text-ink">{c.title}</p>
                          <p className="mt-2 flex-1 text-sm">{c.summary}</p>
                          <span className="mt-4 text-sm font-medium text-ink">
                            Open <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                          </span>
                        </Link>
                      ) : (
                        <div className="flex h-full flex-col p-6">
                          <p className="font-serif text-xl text-ink/60">{c.title}</p>
                          <p className="mt-2 flex-1 text-sm text-muted">{c.summary}</p>
                          <span className="mt-4 text-xs tracking-wide text-muted uppercase">Coming soon</span>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </Container>
      </section>
    </>
  );
}
