import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { Container, Eyebrow } from "@/components/ui";
import AdvanceTax from "@/components/calculators/AdvanceTax";
import Emi from "@/components/calculators/Emi";
import FineGold from "@/components/calculators/FineGold";
import GoldWastage from "@/components/calculators/GoldWastage";
import GstInclusive from "@/components/calculators/GstInclusive";
import RegimeComparison from "@/components/calculators/RegimeComparison";
import { calcBySlug } from "@/lib/calculators";

const components: Record<string, ComponentType> = {
  "regime-comparison": RegimeComparison,
  "advance-tax": AdvanceTax,
  "gst-inclusive": GstInclusive,
  emi: Emi,
  "fine-gold": FineGold,
  "gold-wastage": GoldWastage,
};

export function generateStaticParams() {
  return Object.keys(components).map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/calculators/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const c = calcBySlug(slug);
  return { title: c?.title ?? "Calculator", description: c?.summary };
}

export default async function CalculatorPage(props: PageProps<"/calculators/[slug]">) {
  const { slug } = await props.params;
  const entry = calcBySlug(slug);
  const Calc = components[slug];
  if (!entry || !Calc) notFound();

  return (
    <section>
      <Container className="py-14 sm:py-20">
        <Link href="/calculators" className="text-sm text-muted hover:text-ink">
          ← All calculators
        </Link>
        <div className="mt-8 mb-10">
          <Eyebrow>{entry.group}</Eyebrow>
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{entry.title}</h1>
          <p className="mt-4 max-w-2xl text-lg">{entry.summary}</p>
        </div>
        <Calc />
        <p className="mt-8 max-w-4xl text-xs leading-relaxed text-muted">
          Calculator outputs are indicative. They should be verified with the applicable statutory provisions and the
          official Income Tax Department / GST portal utilities before filing returns or making payments. This tool is
          not affiliated with any government department.
        </p>
      </Container>
    </section>
  );
}
