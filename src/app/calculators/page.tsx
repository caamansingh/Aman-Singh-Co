import type { Metadata } from "next";
import CalculatorBrowser from "@/components/CalculatorBrowser";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Tax & Financial Calculators" };

export default function CalculatorsPage() {
  return (
    <>
      <PageHero
        icon="advisory"
        eyebrow="Calculator centre"
        title="Calculators"
        intro="Tax, GST, business and gems and jewellery calculators. Each shows the tax year and rates used."
      />
      <section>
        <Container className="py-16">
          <CalculatorBrowser />
        </Container>
      </section>
    </>
  );
}
