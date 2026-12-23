import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import Faq from "@/components/Faq";
import { IconTile } from "@/components/decor";
import { Container, Eyebrow, PageHero } from "@/components/ui";
import { firm } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const contacts = [
    { icon: "office", label: "Office", value: firm.address },
    { icon: "email", label: "Email", value: firm.email, href: `mailto:${firm.email}` },
    { icon: "phone", label: "Phone", value: firm.phone, href: `tel:${firm.phone.replace(/[^+\d]/g, "")}` },
    { icon: "linkedin", label: "LinkedIn", value: firm.principal, href: firm.linkedin },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact the firm"
        intro="Office address, email, phone number and an enquiry form."
        icon="email"
        chips={["Office at Virar", "Email", "Phone"]}
      />
      <section>
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12">
          <aside className="space-y-4 lg:col-span-4">
            <div className="card-dark on-dark">
              <p className="t-card">{firm.name}</p>
              <p className="t-body mt-1">{firm.tagline}</p>
              <p className="t-body mt-5 border-t border-white/15 pt-5">
                {firm.principal} - {firm.principalTitle}
                <br />
                ICAI Membership No. {firm.icaiNo}
                <br />
                Firm Registration No. {firm.frn}
              </p>
            </div>
            {contacts.map((c) => {
              const body = (
                <>
                  <IconTile name={c.icon} />
                  <span className="min-w-0">
                    <span className="t-label block text-muted">{c.label}</span>
                    <span className="mt-1 block text-[15px] break-words text-ink">{c.value}</span>
                  </span>
                </>
              );
              const box = "flex items-center gap-4 rounded-xl border border-line bg-white p-5";
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.href.startsWith("https://") && { target: "_blank", rel: "noopener noreferrer" })}
                  className={`group ${box} transition-colors hover:border-royal`}>
                  {body}
                </a>
              ) : (
                <div key={c.label} className={box}>
                  {body}
                </div>
              );
            })}
          </aside>
          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>
        </Container>
      </section>
      <section className="border-t border-line bg-white">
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
