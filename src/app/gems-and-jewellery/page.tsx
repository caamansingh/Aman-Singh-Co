import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, SectionHeading, pad } from "@/components/ui";
import { calculators } from "@/lib/calculators";
import { jewelleryPillars } from "@/lib/content";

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
