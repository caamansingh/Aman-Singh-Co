import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { Container, PageHero } from "@/components/ui";
import { firm } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Consultation enquiry."
        intro="Share a brief description of your requirement. Enquiries are read personally and responded to by the firm."
      />
      <section className="bg-haze">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="bg-ink p-8 text-mist">
              <p className="font-serif text-2xl text-white">{firm.name}</p>
              <p className="mt-1 text-sm">{firm.tagline}</p>
              <p className="mt-6 text-sm">
                {firm.principal} - {firm.principalTitle}
              </p>
              <dl className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-brass uppercase">Office</dt>
                  <dd className="mt-1 text-white">{firm.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-brass uppercase">Email</dt>
                  <dd className="mt-1 text-white">{firm.email}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-brass uppercase">Phone</dt>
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
    </>
  );
}
