import Link from "next/link";
import { ArrowLink, Button, Container, CtaBand, Eyebrow, SectionHeading, pad } from "@/components/ui";
import DueDates from "@/components/DueDates";
import HelpFinder from "@/components/HelpFinder";
import Steps from "@/components/Steps";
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
      <section className="bg-ink">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
          <div className="on-dark lg:col-span-7">
            <Eyebrow light>{firm.tagline}</Eyebrow>
            <h1 className="t-display">
              Professional financial expertise. Trusted business advisory.
            </h1>
            <p className="t-lead mt-8 max-w-xl">
              Chartered accountancy, taxation and financial advisory services, with specialised expertise in gems and
              jewellery manufacturing and business management.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/contact" variant="accent">
                Book a consultation <span aria-hidden>→</span>
              </Button>
              <Button href="/services" variant="outline-light">
                Explore services
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="card sm:p-10">
              <p className="t-label text-muted">The practice at a glance</p>
              <dl className="mt-8 space-y-7">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-baseline gap-5 border-b border-line pb-6 last:border-0 last:pb-0">
                    <dd className="t-stat w-20 text-5xl">{s.value}</dd>
                    <dt className="text-sm text-body">{s.label}</dt>
                  </div>
                ))}
              </dl>
              <div className="mt-8 border-t border-brass pt-6">
                <p className="t-label text-brass">Specialisation</p>
                <p className="t-card mt-3">Gems &amp; Jewellery Manufacturing</p>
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
            <p className="t-sub">{firm.principal}</p>
            <p className="t-meta mt-2">{firm.principalTitle}</p>
            <p className="t-meta mt-1">ICAI Membership No. {firm.icaiNo}</p>
          </div>
          <div className="t-lead space-y-6 lg:col-span-8">
            <p className="t-quote">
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

      {/* Help finder */}
      <section className="border-t border-line bg-haze">
        <Container className="py-24">
          <SectionHeading
            eyebrow="How can we help"
            title="Tell us who you are. We will show you where to start."
            intro="Pick the description that fits you best to see the relevant services and calculators."
          />
          <HelpFinder />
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
          <div className="card-grid sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link
                key={s.id}
                href={`/services#${s.id}`}
                className="group card-link"
              >
                <span className="t-num">{pad(i + 1)}</span>
                <h3 className="t-card mt-5">{s.title}</h3>
                <p className="t-body mt-3 flex-1">{s.summary}</p>
                <span className="mt-6 text-sm font-semibold text-royal">
                  Learn more <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Industry */}
      <section className="on-dark bg-ink text-mist">
        <Container className="py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow light>Specialised industry practice</Eyebrow>
              <h2 className="t-section">
                Where gold is inventory, every gram is a financial decision.
              </h2>
              <p className="t-lead mt-6">
                Practical experience in diamond-studded gold jewellery manufacturing - from metal-loss accounting and
                karigar costing to GST on job work, export compliance and CFO-level reporting.
              </p>
              <div className="mt-8">
                <ArrowLink href="/gems-and-jewellery" light>
                  Explore the industry practice
                </ArrowLink>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {jewelleryPillars.map((p, i) => (
                <div key={p.title} className="card-dark">
                  <span className="t-num">{pad(i + 1)}</span>
                  <h3 className="t-card mt-5">{p.title}</h3>
                  <ul className="t-body mt-4 space-y-2">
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
            <h2 className="t-section">Tax and jewellery calculators, with the workings shown.</h2>
            <p className="t-lead mt-5">
              Every result shows the applicable tax year, the rates applied and the workings, so it can be checked
              line by line.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {featured.map((c) => (
                <li key={c.slug}>
                  <Link href={`/calculators/${c.slug}`} className="block h-full rounded-lg border border-line bg-white px-5 py-4 text-[15px] font-medium text-ink transition-colors hover:border-royal hover:text-royal">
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
            <h2 className="t-section">Next statutory due dates.</h2>
            <div className="mt-8">
              <DueDates limit={6} />
            </div>
            <p className="t-fine mt-4">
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
          <div className="card-grid sm:grid-cols-2 lg:grid-cols-5">
            {cfoServices.slice(0, 5).map((c, i) => (
              <div key={c.title} className="card">
                <span className="t-num">{pad(i + 1)}</span>
                <h3 className="t-card mt-5">{c.title}</h3>
                <p className="t-body mt-3">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="border-t border-line">
        <Container className="py-24">
          <SectionHeading
            eyebrow="How we work"
            title="A clear process, from first question to filed return."
            action={{ href: "/about", label: "About the practice" }}
          />
          <Steps />
        </Container>
      </section>

      <CtaBand title="Share your requirement. We will respond with how we can help." />
    </>
  );
}
