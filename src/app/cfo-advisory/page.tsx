import type { Metadata } from "next";
import { Container, CtaBand, PageHero, SectionHeading, pad } from "@/components/ui";
import { cfoServices } from "@/lib/content";

export const metadata: Metadata = { title: "CFO & Corporate Advisory" };

const audiences = [
  { title: "Business owners", body: "who need a clear, monthly view of profitability and cash." },
  { title: "Promoters", body: "planning expansion, restructuring, fund-raising or a listing." },
  { title: "Growing manufacturers", body: "whose finance function has not kept pace with operations." },
];

export default function CfoPage() {
  return (
    <>
      <PageHero
        eyebrow="CFO & corporate advisory"
        title="Finance leadership, structured around your business calendar."
        intro="For business owners, promoters and growing manufacturing companies that need CFO-level insight and control without building the full function in-house."
      />
      <section className="bg-haze">
        <Container className="grid gap-px py-0 md:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="border-b border-line py-10 md:border-r md:border-b-0 md:px-8 md:first:pl-0 md:last:border-r-0">
              <p className="t-card">{a.title}</p>
              <p className="t-body mt-2">{a.body}</p>
            </div>
          ))}
        </Container>
      </section>
      <section>
        <Container className="py-24">
          <SectionHeading eyebrow="Engagement scope" title="Ten areas of CFO and corporate advisory." />
          <div className="card-grid sm:grid-cols-2 lg:grid-cols-5">
            {cfoServices.map((c, i) => (
              <div key={c.title} className="card">
                <span className="t-num">{pad(i + 1)}</span>
                <h3 className="t-card mt-5">{c.title}</h3>
                <p className="t-body mt-3">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand title="Discuss the finance function your business needs." />
    </>
  );
}
