import type { Metadata } from "next";
import { FullCalendar } from "@/components/DueDates";
import { Container, CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Compliance Calendar" };

export default function CalendarPage() {
  return (
    <>
      <PageHero
        eyebrow="Compliance calendar"
        title="Statutory due dates, month by month."
        intro="Standard due dates for GST, TDS and TCS, income tax, PF and ESI, and company and LLP filings for the next twelve months. Use Add to calendar on any date to save a reminder on your phone."
      />
      <section>
        <Container className="py-16">
          <p className="mb-10 max-w-4xl border-l-2 border-brass bg-white px-5 py-4 text-sm leading-relaxed">
            These are the standard statutory dates, with revisions the firm has reviewed marked as &ldquo;Revised&rdquo;.
            They may not reflect every extension notified by the Government, State-specific dates, or the shift to the
            next working day when a due date falls on a public holiday. Please confirm each date on the relevant
            official portal before acting. For dates specific to your business, send an enquiry.
          </p>
          <FullCalendar />
        </Container>
      </section>
      <CtaBand title="Want your compliance calendar managed for you?" label="Talk to the firm" />
    </>
  );
}
