import type { Metadata } from "next";
import { UpdatesList } from "@/components/Library";
import { Container, PageHero } from "@/components/ui";
import { regulatoryUpdates } from "@/content/library";

export const metadata: Metadata = { title: "Tax & Regulatory Updates" };

export default function RegulatoryUpdatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Regulatory desk"
        title="Tax and regulatory updates, from the official source."
        intro="Notifications, circulars and decisions with publication and effective dates shown separately - each approved by a reviewer before publication."
      />
      <section>
        <Container className="py-16">
          <UpdatesList items={regulatoryUpdates} />
          <p className="mt-10 max-w-4xl text-xs leading-relaxed text-muted">
            Summaries are for general information. Refer to the official notification or circular for the
            authoritative text. Superseded or withdrawn items are archived and not shown as current developments.
          </p>
        </Container>
      </section>
    </>
  );
}
