import type { Metadata } from "next";
import { UpdatesList } from "@/components/Library";
import { Container, PageHero } from "@/components/ui";
import { regulatoryUpdates } from "@/content/library";

export const metadata: Metadata = { title: "Tax & Regulatory Updates" };

export default function RegulatoryUpdatesPage() {
  return (
    <>
      <PageHero
        icon="gst"
        eyebrow="Regulatory desk"
        title="Regulatory Updates"
        intro="Notifications and circulars, with publication and effective dates."
      />
      <section>
        <Container className="py-16">
          <UpdatesList items={regulatoryUpdates} />
          <p className="t-fine mt-10 max-w-4xl">
            Summaries are for general information. Refer to the official notification or circular for the
            authoritative text. Superseded or withdrawn items are archived and not shown as current developments.
          </p>
        </Container>
      </section>
    </>
  );
}
