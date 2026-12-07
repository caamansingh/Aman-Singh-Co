import type { Metadata } from "next";
import { KnowledgeList } from "@/components/Library";
import { Container, PageHero } from "@/components/ui";
import { knowledgeArticles } from "@/content/library";

export const metadata: Metadata = { title: "Knowledge Centre" };

export default function KnowledgeCentrePage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge centre · Tax & regulatory library"
        title="A verified library of Indian tax and regulatory law."
        intro="Search by Act, section, rule, notification or circular number, topic or financial year. Every article links to its official source."
      />
      <section>
        <Container className="py-16">
          <KnowledgeList articles={knowledgeArticles} />
          <p className="mt-10 max-w-4xl text-xs leading-relaxed text-muted">
            Articles are for general educational purposes. Statutory provisions, official guidance and professional
            opinions are labelled separately. Always refer to the linked official source; provisions may have been
            amended after the last-updated date.
          </p>
        </Container>
      </section>
    </>
  );
}
