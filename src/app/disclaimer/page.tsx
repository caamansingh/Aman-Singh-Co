import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Disclaimer" />
      <Container className="max-w-3xl space-y-5 py-16 text-lg leading-relaxed">
        <p>
          The information and calculators on this website are general in nature and are not professional advice.
          Verify figures against the law and the official government portals before acting. The firm accepts no
          liability for any loss arising from reliance on this website. Using this website or sending an enquiry does
          not create a client relationship.
        </p>
      </Container>
    </>
  );
}
