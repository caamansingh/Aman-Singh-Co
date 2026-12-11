import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, SectionHeading, pad } from "@/components/ui";
import { calculators } from "@/lib/calculators";
import { jewelleryPillars, jewelleryWhy } from "@/lib/content";

export const metadata: Metadata = { title: "Gems & Jewellery Industry" };

export default function JewelleryPage() {
  const tools = calculators.filter((c) => c.group === "Gems & Jewellery");
  return (
    <>
      <PageHero
        eyebrow="Industry experience"
        title="Gems & Jewellery"
        intro="Experience in diamond-studded gold jewellery manufacturing, covering inventory, process loss, GST, customs, FEMA and TDS."
      />

      <section>
        <Container className="py-24">
          <SectionHeading eyebrow="Gems & Jewellery" title="Scope of work" />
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
            Overview
          </p>
          <h2 className="t-section max-w-3xl">
            Financial management in jewellery manufacturing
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
            title="Jewellery calculators"
            action={{ href: "/calculators", label: "All calculators" }}
          />
          <ul className="card-grid sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t) => (
              <li key={t.slug}>
                <Link href={`/calculators/${t.slug}`} className="card-link">
                  <p className="t-card">{t.title}</p>
                  <p className="t-body mt-2">{t.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

    </>
  );
}
