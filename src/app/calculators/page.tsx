import type { Metadata } from "next";
import CalculatorBrowser from "@/components/CalculatorBrowser";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Tax & Financial Calculators" };

export default function CalculatorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Calculator centre"
        title="Calculators with the workings, rates and assumptions in plain view."
        intro="Two desks: common tax and business calculators, and industry-specific tools for gems and jewellery - powered by year-versioned tax rules."
      />
      <section>
        <Container className="py-16">
          <CalculatorBrowser />
        </Container>
      </section>
    </>
  );
}
