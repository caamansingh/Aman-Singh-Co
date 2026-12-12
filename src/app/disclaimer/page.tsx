import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { firm } from "@/lib/content";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Disclaimer" intro="The terms on which information on this website is provided." />
      <Container className="py-16 sm:py-20">
        <div className="card max-w-3xl space-y-5 text-[17px] leading-relaxed sm:p-10">
        <p>
          This website gives information about {firm.name}, {firm.tagline}, for visitors who seek it. It is not
          intended to solicit work or to advertise.
        </p>
        <p>
          The information and calculators on this website are general in nature and are not professional advice.
          Verify figures against the law and the official government portals before acting. The firm accepts no
          liability for any loss arising from reliance on this website. Using this website or sending an enquiry does
          not create a client relationship.
        </p>
        </div>
      </Container>
    </>
  );
}
