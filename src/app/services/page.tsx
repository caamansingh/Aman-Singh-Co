import type { Metadata } from "next";
import { Container, CtaBand, PageHero, pad } from "@/components/ui";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Practice disciplines"
        title="Six disciplines. One integrated view of your business."
        intro="Statutory compliance and advisory delivered together, so that tax, audit and financial decisions are made with the full picture in view."
      />
      <section>
        <Container className="py-16">
          <nav aria-label="Services" className="mb-12 flex flex-wrap gap-2">
            {services.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="border border-line bg-white px-4 py-2 text-sm text-ink hover:border-ink">
                {s.title}
              </a>
            ))}
          </nav>
          <div className="border-t border-ink">
            {services.map((s, i) => (
              <article key={s.id} id={s.id} className="grid scroll-mt-32 gap-8 border-b border-line py-14 lg:grid-cols-12">
                <div className="lg:col-span-1">
                  <span className="font-serif text-2xl text-brass">{pad(i + 1)}</span>
                </div>
                <div className="lg:col-span-5">
                  <h2 className="font-serif text-3xl leading-tight sm:text-4xl">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed">{s.summary}</p>
                </div>
                <ul className="grid gap-px self-start border border-line bg-line sm:grid-cols-2 lg:col-span-6">
                  {s.items.map((it) => (
                    <li key={it} className="bg-white px-5 py-4 text-[15px] text-ink">
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand title="Not sure which service fits? Describe the question and we will advise." />
    </>
  );
}
