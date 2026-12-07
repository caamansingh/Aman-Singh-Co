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
          <div className="card-grid lg:grid-cols-3">
            {jewelleryPillars.map((p, i) => (
              <div key={p.title} className="card">
                <span className="t-num">{pad(i + 1)}</span>
                <h3 className="t-card mt-5">{p.title}</h3>
                <ul className="t-body mt-6 divide-y divide-line border-t border-line">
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

      <section className="on-dark bg-ink text-mist">
        <Container className="py-24">
          <p className="t-label mb-5 inline-block border-b border-brass pb-1.5">
            Why it matters
          </p>
          <h2 className="t-section max-w-3xl">
            How professional financial management changes a jewellery business.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {jewelleryWhy.map((w) => (
              <div key={w.title} className="border-t border-brass pt-6">
                <h3 className="t-card">{w.title}</h3>
                <p className="t-body mt-3">{w.body}</p>
              </div>
            ))}
          </div>
          <p className="t-quote mt-16 max-w-3xl">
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
          <ul className="card-grid sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t) => (
              <li key={t.slug} className="bg-white">
                <Link href={`/calculators/${t.slug}`} className="card-link">
                  <p className="t-card">{t.title}</p>
                  <p className="t-body mt-2">{t.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title="Discuss your jewellery business requirement." />
    </>
  );
}
