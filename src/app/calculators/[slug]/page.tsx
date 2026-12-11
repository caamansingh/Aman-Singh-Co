import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow } from "@/components/ui";
import { PrintButton } from "@/components/calculators/parts";
import { calculatorComponents } from "@/components/calculators/registry";
import { calcBySlug, calculators } from "@/lib/calculators";
import { RULES_VERIFIED } from "@/lib/tax";

export function generateStaticParams() {
  return calculators.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/calculators/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const c = calcBySlug(slug);
  return { title: c?.title ?? "Calculator", description: c?.summary };
}

export default async function CalculatorPage(props: PageProps<"/calculators/[slug]">) {
  const { slug } = await props.params;
  const entry = calcBySlug(slug);
  const Calc = calculatorComponents[slug];
  if (!entry || !Calc) notFound();

  return (
    <>
      <div className="border-b border-line bg-white">
        <Container className="py-10 sm:py-14">
        <Link href="/calculators" className="t-meta hover:text-ink print:hidden">
          ← All calculators
        </Link>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{entry.group}</Eyebrow>
            <h1 className="t-page max-w-4xl">{entry.title}</h1>
            <p className="t-lead mt-5 max-w-2xl">{entry.summary}</p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="t-label text-muted">Rules last verified: {RULES_VERIFIED}</p>
            <PrintButton />
          </div>
        </div>
        </Container>
      </div>
      <Container className="py-12 sm:py-16">
        <Calc />
        <p className="t-fine mt-8 max-w-4xl">
          Calculator outputs are indicative and based on the rules version shown above. They should be verified with
          the applicable statutory provisions and the official Income Tax Department / GST portal utilities before
          filing returns or making payments. This tool is not affiliated with any government department.
        </p>
      </Container>
    </>
  );
}
