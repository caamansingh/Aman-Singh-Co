import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import Faq from "@/components/Faq";
import { Container, Eyebrow, PageHero } from "@/components/ui";
import { firm } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact"
      />
      <section className="bg-haze">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="card-dark on-dark">
              <p className="t-card">{firm.name}</p>
              <p className="t-body mt-1">{firm.tagline}</p>
              <p className="t-body mt-6">
                {firm.principal} - {firm.principalTitle}
                <br />
                ICAI Membership No. {firm.icaiNo}
                {firm.frn && (
                  <>
                    <br />
                    Firm Registration No. {firm.frn}
                  </>
                )}
              </p>
              <dl className="t-body mt-8 space-y-4 border-t border-white/15 pt-6">
                <div>
                  <dt className="t-label text-brass">Office</dt>
                  <dd className="mt-1 text-white">{firm.address}</dd>
                </div>
                <div>
                  <dt className="t-label text-brass">Email</dt>
                  <dd className="mt-1 text-white">{firm.email}</dd>
                </div>
                <div>
                  <dt className="t-label text-brass">Phone</dt>
                  <dd className="mt-1 text-white">{firm.phone}</dd>
                </div>
              </dl>
            </div>
          </aside>
          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>
        </Container>
      </section>
      <section className="border-t border-line">
        <Container className="grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Information</Eyebrow>
            <h2 className="t-section">Common questions</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </Container>
      </section>
    </>
  );
}
