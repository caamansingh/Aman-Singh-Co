import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "@/components/decor";
import { Container, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { expertise, firm } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const particulars = [
    { label: "Proprietor", value: firm.principal },
    { label: "Qualification", value: firm.principalTitle },
    { label: "ICAI Membership No.", value: firm.icaiNo },
    { label: "Firm Registration No.", value: firm.frn },
    { label: "Established", value: "2025" },
  ];

  return (
    <>
      <PageHero
        eyebrow="About the firm"
        title={firm.name}
        intro={`A proprietorship firm of Chartered Accountants, established in 2025. The proprietor is ${firm.principal}.`}
        icon="corporate"
        chips={[`FRN ${firm.frn}`, `Membership No. ${firm.icaiNo}`, "Virar, Maharashtra"]}
      />

      <section>
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>Profile</Eyebrow>
            <h2 className="t-section">Professional background</h2>
            <div className="t-lead mt-6 space-y-5">
              <p>
                {firm.principal} is a Chartered Accountant in practice, with experience in taxation, financial advisory,
                accounting, regulatory compliance and management consultancy, including diamond-studded gold jewellery
                manufacturing.
              </p>
              <p>
                Areas covered in that experience include metal flow, process loss, job work, karigar costing,
                work-in-progress, working capital, costing and internal controls.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm font-semibold text-royal">
              <Link href="/services" className="hover:underline">
                Services →
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact →
              </Link>
            </div>
          </div>
          <aside className="self-start lg:col-span-5">
            <div className="card border-t-4 border-t-royal">
              <h2 className="t-label text-royal">Firm particulars</h2>
              <dl className="mt-3 divide-y divide-line">
                {particulars.map((p) => (
                  <div key={p.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5 text-sm">
                    <dt className="text-muted">{p.label}</dt>
                    <dd className="font-semibold text-ink">{p.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-t border-line bg-white">
        <Container className="py-20 sm:py-24">
          <SectionHeading eyebrow="Profile" title="Areas of experience" />
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {expertise.map((e) => (
              <li key={e} className="flex gap-3 border-b border-line py-4 text-[15px] font-medium text-ink">
                <Check />
                {e}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
