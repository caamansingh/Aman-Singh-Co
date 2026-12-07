import type { Metadata } from "next";
import Link from "next/link";
import { Container, CtaBand, PageHero, SectionHeading, pad } from "@/components/ui";
import { calculators } from "@/lib/calculators";
import { jewelleryPillars, jewelleryWhy } from "@/lib/content";

export const metadata: Metadata = { title: "Gems & Jewellery Industry" };

export default function JewelleryPage() {
  const tools = calculators.filter((c) => c.group === "Gems & Jewellery");
  return (
    <>
      <PageHero
        eyebrow="Specialised industry · Gems & Jewellery"
        title="Financial and management consultancy for jewellery manufacturers."
        intro="Specialised experience in diamond-studded gold jewellery manufacturing - where inventory is metal, process loss is a cost line and compliance spans GST, customs, FEMA and TDS."
      />

      <section>
        <Container className="py-24">
          <SectionHeading eyebrow="Scope of work" title="Three pillars of the industry practice." />
          <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
            {jewelleryPillars.map((p, i) => (
              <div key={p.title} className="bg-white p-8">
                <span className="font-serif text-lg text-brass">{pad(i + 1)}</span>
                <h3 className="mt-4 font-serif text-2xl">{p.title}</h3>
                <ul className="mt-6 divide-y divide-line border-t border-line text-[15px]">
                  {p.items.map((it) => (
                    <li key={it} className="py-2.5">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink text-mist">
        <Container className="py-24">
          <p className="mb-5 inline-block border-b border-brass pb-1.5 text-[11px] font-medium tracking-[0.18em] uppercase">
            Why it matters
          </p>
          <h2 className="max-w-3xl font-serif text-4xl leading-[1.1] !text-white sm:text-5xl">
            How professional financial management changes a jewellery business.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {jewelleryWhy.map((w) => (
              <div key={w.title} className="border-t border-brass pt-6">
                <h3 className="font-serif text-2xl !text-white">{w.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-16 max-w-3xl font-serif text-2xl leading-snug text-white">
            In practice this means treating metal with the discipline normally reserved for cash: reconciled in fine
            weight, measured process-wise, costed into every product and reported monthly to the people who run the
            business.
          </p>
        </Container>
      </section>

      <section>
        <Container className="py-24">
          <SectionHeading
            eyebrow="Industry calculators"
            title="Tools built for the jewellery floor."
            action={{ href: "/calculators", label: "All calculators" }}
          />
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t) => (
              <li key={t.title} className="bg-white">
                {t.slug ? (
                  <Link href={`/calculators/${t.slug}`} className="block h-full p-6 hover:bg-haze">
                    <p className="font-serif text-xl text-ink">{t.title}</p>
                    <p className="mt-2 text-sm">{t.summary}</p>
                  </Link>
                ) : (
                  <div className="h-full p-6">
                    <p className="font-serif text-xl text-ink/60">{t.title}</p>
                    <p className="mt-2 text-sm text-muted">{t.summary}</p>
                    <p className="mt-3 text-xs tracking-wide text-muted uppercase">Coming soon</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title="Discuss your jewellery business requirement." />
    </>
  );
}
