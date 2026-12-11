import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Disclaimer" />
      <Container className="max-w-3xl space-y-5 py-16 text-lg leading-relaxed">
        <p>
          This site is for information only. It has been accessed by the visitor on their own initiative and does
          not seek to advertise or solicit work, in line with ICAI guidelines.
        </p>
        <p>
          This website is maintained for informational purposes in line with the guidelines of the Institute of
          Chartered Accountants of India. It does not constitute advertisement or solicitation of professional work.
        </p>
        <p>
          The information and calculators on this site are general in nature and are not professional advice.
          Visitors should seek specific advice before acting on any information. The firm accepts no liability for
          any loss arising from reliance on the contents of this site.
        </p>
        <p>
          Calculator outputs are indicative and should be verified against the applicable statutory provisions and the
          official government portals before filing returns or making payments.
        </p>
      </Container>
    </>
  );
}
