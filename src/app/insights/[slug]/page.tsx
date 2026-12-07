import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/Article";
import { formatIsoDate, insights } from "@/content/library";
import { firm } from "@/lib/content";

export function generateStaticParams() {
  const params = insights.map((i) => ({ slug: i.slug }));
  // The build needs at least one path; the placeholder renders "not found" until articles are published.
  return params.length ? params : [{ slug: "coming-soon" }];
}

export async function generateMetadata(props: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const i = insights.find((x) => x.slug === slug);
  return { title: i?.title ?? "Insights", description: i?.summary };
}

export default async function InsightPage(props: PageProps<"/insights/[slug]">) {
  const { slug } = await props.params;
  const i = insights.find((x) => x.slug === slug);
  if (!i) notFound();
  return (
    <Article
      back={{ href: "/insights", label: "Insights" }}
      eyebrow={i.category}
      title={i.title}
      meta={
        <>
          {firm.principal} · {formatIsoDate(i.published)}
        </>
      }
      body={i.body}
      sources={i.sources}
    />
  );
}
