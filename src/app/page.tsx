import Link from "next/link";
import { ArrowLink, Button, Container, CtaBand, Eyebrow, SectionHeading, pad } from "@/components/ui";
import DueDates from "@/components/DueDates";
import { QuickRegime } from "@/components/calculators/RegimeComparison";
import { UpdatesList } from "@/components/Library";
import { regulatoryUpdates } from "@/content/library";
import { calcBySlug, calculators } from "@/lib/calculators";
import { cfoServices, firm, jewelleryPillars, services } from "@/lib/content";

const stats = [
  { value: `${firm.years}`, label: "Years of practice" },
  { value: "6", label: "Practice disciplines" },
  { value: `${calculators.length}`, label: "Working calculators" },
];

export default function Home() {
  const featured = ["fine-gold", "gold-wastage", "gst-inclusive", "advance-tax", "emi", "interest-234"]
    .map(calcBySlug)
    .filter((c) => c !== undefined);
  const ticker = [
    "Direct Taxation",
    "GST Advisory",
    "Audit & Assurance",
    "Corporate Compliance",
    "FEMA & International Tax",
    "Gold & Diamond Inventory",
    "Virtual CFO",
    "Working Capital",
    "MIS Reporting",
    "IPO Readiness",
  ];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-white">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>{firm.tagline}</Eyebrow>
            <h1 className="font-serif text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
              Professional financial expertise. Trusted business advisory.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed">
              Chartered accountancy, taxation and financial advisory services, with specialised expertise in gems and
              jewellery manufacturing and business management.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/contact">
                Book a consultation <span aria-hidden>→</span>
              </Button>
              <Button href="/services" variant="secondary">
                Explore services
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-ink p-8 text-white sm:p-10">
              <p className="text-[11px] tracking-[0.18em] text-mist uppercase">The practice at a glance</p>
              <dl className="mt-8 space-y-7">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-baseline gap-5 border-b border-white/15 pb-6 last:border-0 last:pb-0">
                    <dd className="w-20 font-serif text-5xl text-white">{s.value}</dd>
                    <dt className="text-sm text-mist">{s.label}</dt>
                  </div>
                ))}
              </dl>
              <div className="mt-8 border-t border-brass pt-6">
                <p className="text-[11px] tracking-[0.18em] text-brass uppercase">Specialisation</p>
                <p className="mt-2 font-serif text-2xl text-white">Gems &amp; Jewellery Manufacturing</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Practice areas ticker */}
      <section className="overflow-hidden border-b border-line bg-haze" aria-label="Practice areas">
        <div className="ticker flex w-max gap-12 py-5 text-sm whitespace-nowrap text-ink">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-12" aria-hidden={i >= ticker.length}>
              {t}
              <span className="h-1 w-1 bg-brass" />
            </span>
          ))}
        </div>
      </section>

      {/* The practice */}
      <section>
        <Container className="grid gap-12 py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The practice</Eyebrow>
            <p className="font-serif text-3xl leading-snug text-ink">{firm.principal}</p>
            <p className="mt-2 text-sm text-muted">{firm.principalTitle}</p>
            <p className="mt-1 text-sm text-muted">ICAI Membership No. {firm.icaiNo}</p>
          </div>
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-8">
            <p className="font-serif text-3xl leading-snug text-ink sm:text-4xl">
              Thirteen years across taxation, financial advisory, compliance and management consultancy.
            </p>
            <p>
              The practice works with businesses on the decisions behind the numbers - financial management, business
              process improvement, working capital, costing, profitability, internal controls and CFO functions -
              alongside rigorous statutory compliance.
            </p>
            <ArrowLink href="/about">Read the professional profile</ArrowLink>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="border-t border-line bg-white">
        <Container className="py-24">
          <SectionHeading
            eyebrow="Practice disciplines"
            title="Six disciplines. One integrated view of your business."
            action={{ href: "/services", label: "View all services" }}
          />
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link
                key={s.id}
                href={`/services#${s.id}`}
                className="group flex flex-col bg-white p-8 transition-colors hover:bg-haze"
              >
                <span className="font-serif text-lg text-brass">{pad(i + 1)}</span>
                <h3 className="mt-6 font-serif text-2xl leading-snug">{s.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed">{s.summary}</p>
                <span className="mt-6 text-sm font-medium text-ink">
                  Learn more <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Industry */}
      <section className="bg-ink text-mist">
        <Container className="py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow light>Specialised industry practice</Eyebrow>
              <h2 className="font-serif text-4xl leading-[1.1] !text-white sm:text-5xl">
                Where gold is inventory, every gram is a financial decision.
              </h2>
              <p className="mt-6 text-lg leading-relaxed">
                Practical experience in diamond-studded gold jewellery manufacturing - from metal-loss accounting and
                karigar costing to GST on job work, export compliance and CFO-level reporting.
              </p>
              <div className="mt-8">
                <ArrowLink href="/gems-and-jewellery" light>
                  Explore the industry practice
                </ArrowLink>
              </div>
            </div>
            <div className="grid gap-px bg-white/15 sm:grid-cols-3 lg:col-span-7">
              {jewelleryPillars.map((p, i) => (
                <div key={p.title} className="bg-ink p-6">
                  <span className="font-serif text-brass">{pad(i + 1)}</span>
                  <h3 className="mt-4 font-serif text-xl !text-white">{p.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm">
                    {p.items.slice(0, 4).map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Calculators + due dates */}
      <section>
        <Container className="grid gap-16 py-24 lg:grid-cols-2">
          <div>
            <Eyebrow>Calculator centre</Eyebrow>
            <h2 className="font-serif text-4xl leading-[1.1]">Tax and jewellery calculators, with the workings shown.</h2>
            <p className="mt-4">
              Every result shows the applicable tax year, the rates applied and the workings, so it can be checked
              line by line.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
              {featured.map((c) => (
                <li key={c.slug}>
                  <Link href={`/calculators/${c.slug}`} className="block h-full bg-white px-4 py-3.5 text-sm text-ink hover:bg-haze">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <QuickRegime />
            </div>
          </div>
          <div>
            <Eyebrow>Compliance calendar</Eyebrow>
            <h2 className="font-serif text-4xl leading-[1.1]">Next statutory due dates.</h2>
            <div className="mt-8">
              <DueDates limit={6} />
            </div>
            <p className="mt-4 text-xs text-muted">
              Standard dates for monthly GST filers and non-government deductors. Dates can be extended by notification
              - confirm on the official portal.
            </p>
            <div className="mt-6">
              <ArrowLink href="/compliance-calendar">Full calendar</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Regulatory desk */}
      <section className="border-t border-line bg-white">
        <Container className="py-24">
          <SectionHeading
            eyebrow="Regulatory desk"
            title="Latest tax and regulatory updates."
            intro="Each update is sourced from the official publication and approved by a reviewer before it appears here."
            action={{ href: "/regulatory-updates", label: "All updates" }}
          />
          <UpdatesList items={regulatoryUpdates} limit={4} />
          <div className="mt-8">
            <ArrowLink href="/knowledge-centre">Knowledge centre</ArrowLink>
          </div>
        </Container>
      </section>

      {/* CFO */}
      <section className="border-t border-line bg-white">
        <Container className="py-24">
          <SectionHeading
            eyebrow="CFO & corporate advisory"
            title="Finance leadership for promoters and growing manufacturers."
            action={{ href: "/cfo-advisory", label: "CFO advisory" }}
          />
          <div className="grid gap-px border border-line bg-line md:grid-cols-5">
            {cfoServices.slice(0, 5).map((c, i) => (
              <div key={c.title} className="bg-white p-6">
                <span className="font-serif text-brass">{pad(i + 1)}</span>
                <h3 className="mt-4 font-serif text-xl">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Share your requirement. We will respond with how we can help." />
    </>
  );
}
