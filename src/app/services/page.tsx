import type { Metadata } from "next";
import { Check, IconTile } from "@/components/decor";
import { Container, PageHero } from "@/components/ui";
import { services } from "@/lib/content";
import ServiceNav from "@/components/ServiceNav";

export const metadata: Metadata = { title: "Services" };

function ServiceItems({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {items.map((it) => (
        <li key={it} className="flex gap-3 border-b border-line py-3.5 text-[15px] text-ink">
          <Check />
          {it}
        </li>
      ))}
    </ul>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Areas of work"
        intro="Direct tax, GST, corporate compliance, FEMA, international taxation and financial advisory."
        icon="advisory"
        chips={["Direct Tax", "GST", "Corporate Law", "FEMA", "Advisory"]}
      />
      <section>
        <Container className="py-12 sm:py-16">
          <ServiceNav items={services.map(({ id, title }) => ({ id, title }))} />
          <div className="space-y-6">
            {services.map((s) => (
              <article key={s.id} id={s.id} className="card scroll-mt-48 lg:p-10">
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <IconTile name={s.id} />
                    <h2 className="t-sub mt-5">{s.title}</h2>
                    {s.id !== "audit" && <p className="t-body mt-3">{s.summary}</p>}
                  </div>
                  <div className="lg:col-span-7">
                    {s.id === "audit" ? (
                      // Services reserved for Chartered Accountants are "pull" only under ICAI guidelines,
                      // so they stay hidden until the visitor asks to see them.
                      <details>
                        <summary className="inline-block cursor-pointer rounded-md border border-royal px-5 py-3 text-[15px] font-semibold text-royal transition-colors hover:bg-royal hover:text-white">
                          View audit and attestation services
                        </summary>
                        <p className="t-body mt-6 mb-2">{s.summary}</p>
                        <ServiceItems items={s.items} />
                      </details>
                    ) : (
                      <ServiceItems items={s.items} />
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
