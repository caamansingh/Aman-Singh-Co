import type { Metadata } from "next";
import DueDates from "@/components/DueDates";
import { Container, CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Compliance Calendar" };

export default function CalendarPage() {
  return (
    <>
      <PageHero
        eyebrow="Compliance calendar"
        title="Statutory due dates for the months ahead."
        intro="GST, TDS, income-tax and ROC dates for monthly GST filers and non-government deductors."
      />
      <section>
        <Container className="py-16">
          <DueDates />
          <p className="mt-6 max-w-3xl text-sm text-muted">
            Standard statutory dates only. Due dates can be extended by government notification, and some apply only to
            particular classes of taxpayer - please confirm on the official portal before relying on them.
          </p>
        </Container>
      </section>
      <CtaBand title="Want your compliance calendar managed for you?" label="Talk to the firm" />
    </>
  );
}
