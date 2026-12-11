import type { Metadata } from "next";
import { Container, Eyebrow, PageHero, SectionHeading, pad } from "@/components/ui";
import { expertise, firm } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={firm.name}
        intro="Chartered Accountants. Proprietorship firm, established 2025."
      />

      <section>
        <Container className="grid gap-12 py-24 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="card">
              <p className="t-sub">{firm.principal}</p>
              <p className="t-body mt-2">{firm.principalTitle}</p>
              <p className="t-label mt-6 border-t border-line pt-4 text-muted">
                ICAI Membership No. {firm.icaiNo}
                {firm.frn && <span className="mt-2 block">Firm Registration No. {firm.frn}</span>}
              </p>
            </div>
          </aside>
          <div className="t-lead space-y-6 lg:col-span-8">
            <Eyebrow>Profile</Eyebrow>
            <h2 className="t-section">Professional background</h2>
            <p>
              {firm.principal} is a Chartered Accountant in practice, with experience in taxation, financial advisory,
              accounting, regulatory compliance and management consultancy, including diamond-studded gold jewellery
              manufacturing.
            </p>
            <p>
              Areas covered in that experience include metal flow, process loss, job work, karigar costing,
              work-in-progress, working capital, costing and internal controls.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-white">
        <Container className="py-24">
          <SectionHeading eyebrow="Profile" title="Areas of experience" />
          <ol className="card-grid sm:grid-cols-2 lg:grid-cols-5">
            {expertise.map((e, i) => (
              <li key={e} className="card">
                <span className="t-num">{pad(i + 1)}</span>
                <p className="t-body mt-4 text-ink">{e}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

    </>
  );
}
