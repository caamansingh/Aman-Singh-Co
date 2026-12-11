import type { Metadata } from "next";
import { Container, PageHero, SectionHeading, pad } from "@/components/ui";
import { cfoServices } from "@/lib/content";

export const metadata: Metadata = { title: "CFO & Corporate Advisory" };

export default function CfoPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="CFO & Corporate Advisory"
      />
      <section>
        <Container className="py-24">
          <SectionHeading eyebrow="CFO & corporate advisory" title="Areas covered" />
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
    </>
  );
}
