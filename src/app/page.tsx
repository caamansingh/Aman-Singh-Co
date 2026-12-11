import Link from "next/link";
import { ArrowLink, Button, Container, Eyebrow, SectionHeading } from "@/components/ui";
import DueDates from "@/components/DueDates";
import { QuickRegime } from "@/components/calculators/RegimeComparison";
import { UpdatesList } from "@/components/Library";
import { regulatoryUpdates } from "@/content/library";
import { calcBySlug } from "@/lib/calculators";
import { firm } from "@/lib/content";

// ICAI website guidelines (Code of Ethics 3.3): services appear only when the visitor
// asks for them, so this page carries firm particulars, links and professional information.
export default function Home() {
  const featured = ["fine-gold", "gold-wastage", "gst-inclusive", "advance-tax", "emi", "interest-234"]
    .map(calcBySlug)
    .filter((c) => c !== undefined);
  const particulars = [
    { label: "Office", value: firm.address },
    { label: "Email", value: firm.email },
    { label: "Phone", value: firm.phone },
  ];

  return (
    <>
      {/* Firm particulars */}
      <section className="on-dark bg-ink text-mist">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="t-page">{firm.name}</h1>
            <p className="t-lead mt-3">{firm.tagline}</p>
            {firm.frn && <p className="t-body mt-2">Firm Registration No. {firm.frn}</p>}
            <p className="t-body mt-6">
              {firm.principal}
              <br />
              ICAI Membership No. {firm.icaiNo}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/about" variant="light">
                About
              </Button>
              <Button href="/services" variant="light">
                Services
              </Button>
              <Button href="/contact" variant="light">
                Contact
              </Button>
            </div>
          </div>
          <dl className="card-dark space-y-5 self-start">
            {particulars.map((p) => (
              <div key={p.label}>
                <dt className="t-label text-champagne">{p.label}</dt>
                <dd className="t-body mt-1">{p.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Calculators + due dates */}
      <section>
        <Container className="grid gap-16 py-16 lg:grid-cols-2">
          <div>
            <Eyebrow>Calculator centre</Eyebrow>
            <h2 className="t-section">Calculators</h2>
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
            <h2 className="t-section">Next statutory due dates</h2>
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

      {/* Regulatory updates */}
      <section className="border-t border-line bg-white">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Regulatory desk"
            title="Tax and regulatory updates"
            intro="Each update is sourced from the official publication and approved by a reviewer before it appears here."
            action={{ href: "/regulatory-updates", label: "All updates" }}
          />
          <UpdatesList items={regulatoryUpdates} limit={4} />
          <div className="mt-8">
            <ArrowLink href="/knowledge-centre">Knowledge centre</ArrowLink>
          </div>
        </Container>
      </section>
    </>
  );
}
