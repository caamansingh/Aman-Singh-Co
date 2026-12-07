import type { Metadata } from "next";
import { Container, CtaBand, Eyebrow, PageHero, SectionHeading, pad } from "@/components/ui";
import { approach, expertise, firm, principles } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the firm"
        title={firm.name}
        intro="A Chartered Accountancy and management consultancy practice focused on taxation, compliance and practical financial decision-making for Indian businesses."
      />

      <section>
        <Container className="grid gap-12 py-24 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="border-t-4 border-ink bg-white p-8">
              <p className="font-serif text-3xl text-ink">{firm.principal}</p>
              <p className="mt-2 text-sm">{firm.principalTitle}</p>
              <p className="mt-6 border-t border-line pt-4 text-xs tracking-[0.14em] text-muted uppercase">
                ICAI Membership No. {firm.icaiNo}
              </p>
            </div>
          </aside>
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-8">
            <Eyebrow>Professional journey</Eyebrow>
            <h2 className="font-serif text-4xl leading-[1.1]">Thirteen years across compliance, finance and the shop floor.</h2>
            <p>
              {firm.principal} is a practising Chartered Accountant with thirteen years of professional experience across
              taxation, financial advisory, accounting, regulatory compliance and management consultancy, with specialised
              experience in diamond-studded gold jewellery manufacturing.
            </p>
            <p>
              Over thirteen years of practice, the work has spanned taxation, regulatory compliance, financial
              management, business process improvement and management reporting. A significant part of this experience
              has been in the Gems &amp; Jewellery Manufacturing Industry, particularly diamond-studded gold jewellery
              manufacturing.
            </p>
            <p>
              This exposure brings a working understanding of manufacturing operations - metal flow, process loss, job
              work, karigar costing and work-in-progress - and of the finance functions that sit around them: working
              capital, costing, profitability analysis, internal controls and the responsibilities of a CFO.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-white">
        <Container className="py-24">
          <SectionHeading eyebrow="Areas of expertise" title="Depth across disciplines." />
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {expertise.map((e, i) => (
              <li key={e} className="bg-white p-6">
                <span className="font-serif text-brass">{pad(i + 1)}</span>
                <p className="mt-3 text-ink">{e}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="py-24">
          <SectionHeading eyebrow="Professional philosophy" title="Principles that guide every engagement." />
          <div className="grid gap-10 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-ink pt-6">
                <h3 className="font-serif text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-white">
        <Container className="py-24">
          <SectionHeading eyebrow="Approach to client servicing" title="A focus on practical business solutions." />
          <ol className="grid gap-px border border-line bg-line md:grid-cols-4">
            {approach.map((a, i) => (
              <li key={a.title} className="bg-white p-8">
                <span className="grid h-10 w-10 place-items-center bg-ink font-serif text-white">{i + 1}</span>
                <h3 className="mt-6 font-serif text-2xl">{a.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{a.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand title="Discuss your requirement with the firm." />
    </>
  );
}
