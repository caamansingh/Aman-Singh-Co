import Link from "next/link";
import { ArrowLink, Container, Eyebrow, HeroChips, SectionHeading } from "@/components/ui";
import { HeroBackdrop } from "@/components/decor";
import DueDates from "@/components/DueDates";
import { IconTile, Svg } from "@/components/decor";
import HeroGraphic from "@/components/HeroGraphic";
import { QuickRegime } from "@/components/calculators/RegimeComparison";
import { UpdatesList } from "@/components/Library";
import { regulatoryUpdates } from "@/content/library";
import { calcBySlug, calculators } from "@/lib/calculators";
import { expertise, firm, resources, services } from "@/lib/content";

// ICAI advertisement guidelines (Code of Ethics 2026, ch. 3): keep this page factual - no slogans,
// claims of quality, client counts, testimonials, fees or "book a consultation" calls. Audit and
// attestation services are reserved for Chartered Accountants and are "pull" only, so they are not
// listed here.
const homeServices = [
  ...services.filter((s) => s.id !== "audit").map((s) => ({ href: `/services#${s.id}`, icon: s.id, title: s.title, body: s.summary, items: s.items.slice(0, 4) })),
  {
    href: "/cfo-advisory",
    icon: "corporate",
    title: "CFO & Corporate Advisory",
    body: "CFO functions, MIS, cash flow forecasting, budgeting, internal controls and business restructuring.",
    items: ["MIS Reporting", "Cash Flow Forecasting", "Budgeting", "Internal Controls"],
  },
];

const tiles = [
  {
    href: "/gems-and-jewellery",
    icon: "gems",
    title: "Gems & Jewellery",
    body: "Industry experience in jewellery manufacturing",
    bg: "from-[#0d2a5c] via-[#1f4a91] to-[#3b73c4]",
  },
  {
    href: "/calculators",
    icon: "advisory",
    title: "Calculators",
    body: "Tax, GST, business and gold calculators",
    bg: "from-[#131a33] via-[#2c3568] to-[#5a68b0]",
  },
  {
    href: "/compliance-calendar",
    icon: "direct-tax",
    title: "Compliance Calendar",
    body: "Statutory due dates for the next twelve months",
    bg: "from-[#0b3348] via-[#11607a] to-[#3a93a8]",
  },
];

export default function Home() {
  const featured = ["income-tax", "gst-inclusive", "advance-tax", "interest-234", "emi", "fine-gold"]
    .map(calcBySlug)
    .filter((c) => c !== undefined);

  const facts = [
    { value: "2025", label: "Year established" },
    { value: firm.frn, label: "Firm Registration No." },
    { value: firm.icaiNo, label: "ICAI Membership No." },
    { value: "Virar", label: "Office in Maharashtra" },
  ];

  return (
    <>
      {/* Banner */}
      <section className="on-dark hero-bg relative overflow-hidden">
        <HeroBackdrop />
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="t-label mb-5 flex items-center gap-3 text-champagne">
              <span aria-hidden className="h-px w-10 shrink-0 bg-champagne" />
              Virar, Maharashtra · Established 2025
            </p>
            <h1 className="font-serif text-[2.75rem] leading-[1.05] font-semibold text-white sm:text-6xl lg:text-7xl">
              {firm.name}
            </h1>
            <p className="mt-4 text-xl font-medium text-white sm:text-2xl">{firm.tagline}</p>
            <span aria-hidden className="gold-rule mt-6 block" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
              A proprietorship firm of Chartered Accountants. Areas of work include taxation, GST, company law
              compliance, FEMA and financial advisory for individuals and businesses.
            </p>
            <HeroChips items={["Direct Tax", "GST", "Corporate Law", "FEMA", "CFO Advisory"]} />
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/services" className="rounded-full bg-gradient-to-r from-[#ecdcb4] to-[#c9a96a] px-8 py-3.5 text-[15px] font-semibold text-[#141a2e] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 motion-reduce:hover:translate-y-0">
                Services
              </Link>
              <Link href="/about" className="rounded-full border border-white/40 px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-ink">
                About the firm
              </Link>
            </div>
          </div>
          <div className="hidden sm:block lg:col-span-5">
            <HeroGraphic />
          </div>
        </Container>
      </section>

      {/* Firm facts */}
      <section className="border-b border-line bg-white">
        <Container className="py-8">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map((f, i) => {
              const solid = i === facts.length - 1;
              return (
                <div
                  key={f.label}
                  className={`flex flex-col-reverse rounded-2xl px-5 py-5 ${solid ? "bg-gradient-to-br from-[#1b2a5c] to-[#455b99] text-white shadow-xl shadow-royal/25" : "text-ink"}`}
                >
                  <dt className={`mt-1 text-sm ${solid ? "text-mist" : "text-muted"}`}>{f.label}</dt>
                  <dd className="font-serif text-3xl font-semibold sm:text-4xl">{f.value}</dd>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>

      {/* Feature tiles */}
      <section className="bg-white">
        <Container className="pt-12 pb-20">
          <ul className="grid gap-5 md:grid-cols-3">
            {tiles.map((t) => (
              <li key={t.href} className="reveal">
                <Link
                  href={t.href}
                  className={`group relative flex h-72 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br p-7 text-white shadow-lg shadow-ink/10 transition hover:-translate-y-1 hover:shadow-2xl motion-reduce:hover:translate-y-0 ${t.bg}`}
                >
                  <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:36px_36px]" />
                  <span aria-hidden className="absolute -top-6 -right-6 text-white/15 transition-transform duration-500 group-hover:scale-110 motion-reduce:group-hover:scale-100">
                    <Svg name={t.icon} size={210} />
                  </span>
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                  <span className="relative mb-4 text-[#ecdcb4]">
                    <Svg name={t.icon} size={40} />
                  </span>
                  <h2 className="relative text-xl font-semibold text-white">{t.title}</h2>
                  <p className="relative mt-1 text-sm text-white/80">{t.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-[#eef1f7]">
        <Container className="py-20 sm:py-24">
          <SectionHeading eyebrow="Services" title="Areas of work" action={{ href: "/services", label: "All services" }} />
          <ul className="grid gap-5 md:grid-cols-2">
            {homeServices.map((s) => (
              <li key={s.href} className="reveal">
                <Link
                  href={s.href}
                  className="card-rich group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border border-line p-7 shadow-sm sm:flex-row transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 motion-reduce:hover:translate-y-0"
                >
                  <span aria-hidden className="absolute -right-4 -bottom-6 text-royal/[0.06]">
                    <Svg name={s.icon} size={130} />
                  </span>
                  <IconTile name={s.icon} />
                  <span className="relative">
                    <h3 className="t-card">{s.title}</h3>
                    <p className="t-body mt-2">{s.body}</p>
                    <span className="mt-4 flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <span key={item} className="rounded-full border border-royal/15 bg-royal/[0.07] px-3 py-1 text-xs font-medium text-royal-dark">
                          {item}
                        </span>
                      ))}
                    </span>
                    <span className="mt-5 inline-block text-sm font-semibold text-royal">
                      View details <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* About */}
      <section className="bg-white">
        <Container className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <ul className="grid grid-cols-2 gap-3">
            {expertise.filter((e) => !/audit/i.test(e)).slice(0, 8).map((e, i) => (
              <li
                key={e}
                className={`reveal flex min-h-24 items-end rounded-2xl p-5 text-sm font-semibold ${[0, 3, 4, 7].includes(i) ? "bg-gradient-to-br from-[#1b2a5c] to-[#455b99] text-white" : "bg-[#f4efe3] text-ink"}`}
              >
                {e}
              </li>
            ))}
          </ul>
          <div>
            <Eyebrow>About</Eyebrow>
            <h2 className="t-section">{firm.name}</h2>
            <span aria-hidden className="gold-rule mt-4 block" />
            <p className="t-lead mt-6">
              A proprietorship firm of Chartered Accountants, established in 2025. The proprietor, {firm.principal}, is
              a Chartered Accountant in practice with experience that includes diamond-studded gold jewellery
              manufacturing.
            </p>
            <Link href="/about" className="mt-8 inline-flex rounded-full bg-royal px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-royal-dark">
              About the firm
            </Link>
          </div>
        </Container>
      </section>

      {/* Calculators + due dates */}
      <section className="border-y border-line">
        <Container className="py-20 sm:py-24">
          <SectionHeading
            eyebrow="Tools"
            title="Calculators and due dates"
            intro="Each calculator shows the tax year, the rates applied and the workings."
            action={{ href: "/calculators", label: `All ${calculators.length} calculators` }}
          />

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/calculators/${c.slug}`}
                  className="group flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-4 text-[15px] font-medium text-ink transition-colors hover:border-royal hover:text-royal"
                >
                  {c.title}
                  <span aria-hidden className="text-royal transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <QuickRegime />
            </div>
            <div className="card min-w-0 lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="t-card">Next statutory due dates</h3>
                <ArrowLink href="/compliance-calendar">Full calendar</ArrowLink>
              </div>
              <DueDates limit={5} />
              <p className="t-fine mt-4">
                Standard dates for monthly GST filers and non-government deductors. Dates can be extended by
                notification - confirm on the official portal.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Resources */}
      <section className="bg-white">
        <Container className="py-20 sm:py-24">
          <SectionHeading eyebrow="Resources" title="Tax and regulatory information" />
          {regulatoryUpdates.length > 0 && (
            <div className="mb-10">
              <UpdatesList items={regulatoryUpdates} limit={3} />
            </div>
          )}
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resources.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="card-link">
                  <h3 className="t-card">{r.label}</h3>
                  <p className="t-body mt-2 flex-1">{r.note}</p>
                  <span aria-hidden className="mt-6 text-royal">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
