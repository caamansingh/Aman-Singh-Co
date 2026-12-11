import type { Metadata } from "next";
import { Container, PageHero, pad } from "@/components/ui";
import { firm, services } from "@/lib/content";
import ServiceNav from "@/components/ServiceNav";

export const metadata: Metadata = { title: "Services" };

function ServiceItems({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {items.map((it) => (
        <li key={it} className="t-body rounded-lg border border-line bg-white px-5 py-4 text-ink">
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
        eyebrow={firm.name}
        title="Services"
      />
      <section>
        <Container className="py-16">
          <ServiceNav items={services.map(({ id, title }) => ({ id, title }))} />
          <div>
            {services.map((s, i) => (
              <article key={s.id} id={s.id} className="grid scroll-mt-48 gap-8 border-b border-line py-14 first:pt-4 lg:grid-cols-12">
                <div className="lg:col-span-1">
                  <span className="t-num">{pad(i + 1)}</span>
                </div>
                {s.id === "audit" ? (
                  // Services reserved for Chartered Accountants are "pull" only under ICAI guidelines,
                  // so they stay hidden until the visitor asks to see them.
                  <div className="lg:col-span-11">
                    <h2 className="t-sub">{s.title}</h2>
                    <details className="mt-4">
                      <summary className="t-body inline-block cursor-pointer rounded-lg border border-line bg-white px-5 py-3 font-semibold text-ink">
                        View audit and attestation services
                      </summary>
                      <p className="t-lead mt-6">{s.summary}</p>
                      <ServiceItems items={s.items} className="mt-6 lg:grid-cols-4" />
                    </details>
                  </div>
                ) : (
                  <>
                    <div className="lg:col-span-5">
                      <h2 className="t-sub">{s.title}</h2>
                      <p className="t-lead mt-4">{s.summary}</p>
                    </div>
                    <ServiceItems items={s.items} className="self-start lg:col-span-6" />
                  </>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
