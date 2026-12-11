import type { Metadata } from "next";
import { InsightList } from "@/components/Library";
import { Container, PageHero } from "@/components/ui";
import { insights } from "@/content/library";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  return (
    <>
      <PageHero
        icon="advisory"
        eyebrow="Insights · Professional articles"
        title="Insights"
        intro="Articles on financial management, taxation and the gems & jewellery industry."
      />
      <section>
        <Container className="py-16">
          <InsightList items={insights} />
        </Container>
      </section>
    </>
  );
}
