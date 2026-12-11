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
        intro="CFO functions, management reporting, cash flow forecasting, budgeting, internal controls and business restructuring."
        icon="advisory"
        chips={["MIS Reporting", "Cash Flow", "Budgeting", "Internal Controls"]}
      />
      <section>
        <Container className="py-20 sm:py-24">
          <SectionHeading eyebrow="CFO & corporate advisory" title="Areas covered" />
          <ol className="grid gap-5 md:grid-cols-2">
            {cfoServices.map((c, i) => (
              <li key={c.title} className="card flex gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-haze font-serif text-xl font-semibold text-royal">
                  {pad(i + 1)}
                </span>
                <div>
                  <h3 className="t-card">{c.title}</h3>
                  <p className="t-body mt-2">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
