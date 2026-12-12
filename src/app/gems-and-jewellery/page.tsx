import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "@/components/decor";
import { Container, PageHero, SectionHeading, pad } from "@/components/ui";
import { calculators } from "@/lib/calculators";
import { jewelleryPillars } from "@/lib/content";

export const metadata: Metadata = { title: "Gems & Jewellery Industry" };

export default function JewelleryPage() {
  const tools = calculators.filter((c) => c.group === "Gems & Jewellery");
  return (
    <>
      <PageHero
        icon="gems"
        eyebrow="Proprietor's experience"
        title="Gems & Jewellery"
        intro="The proprietor's experience includes work with a jewellery manufacturer. Areas of work for this industry include inventory, process loss, GST, customs, FEMA and TDS."
      />

      <section>
        <Container className="py-20 sm:py-24">
          <SectionHeading eyebrow="Gems & Jewellery" title="Scope of work" />
          <div className="card-grid lg:grid-cols-3">
            {jewelleryPillars.map((p, i) => (
              <div key={p.title} className="card border-t-4 border-t-royal">
                <span className="t-num">{pad(i + 1)}</span>
                <h3 className="t-card mt-4">{p.title}</h3>
                <ul className="mt-6 divide-y divide-line border-t border-line">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3 py-3 text-[15px] text-ink">
                      <Check />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-white">
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow="Industry calculators"
            title="Jewellery calculators"
            action={{ href: "/calculators", label: "All calculators" }}
          />
          <ul className="card-grid sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((t) => (
              <li key={t.slug}>
                <Link href={`/calculators/${t.slug}`} className="group card-link bg-paper">
                  <p className="t-card">{t.title}</p>
                  <p className="t-body mt-2 flex-1">{t.summary}</p>
                  <span className="mt-4 text-sm font-semibold text-royal">
                    Open <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
