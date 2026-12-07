import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/Article";
import { formatIsoDate, knowledgeArticles } from "@/content/library";

export function generateStaticParams() {
  const params = knowledgeArticles.map((a) => ({ slug: a.slug }));
  // The build needs at least one path; the placeholder renders "not found" until articles are published.
  return params.length ? params : [{ slug: "coming-soon" }];
}

export async function generateMetadata(props: PageProps<"/knowledge-centre/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const a = knowledgeArticles.find((x) => x.slug === slug);
  return { title: a?.title ?? "Knowledge Centre", description: a?.summary };
}

export default async function KnowledgeArticlePage(props: PageProps<"/knowledge-centre/[slug]">) {
  const { slug } = await props.params;
  const a = knowledgeArticles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <Article
      back={{ href: "/knowledge-centre", label: "Knowledge centre" }}
      eyebrow={`${a.category} · ${a.fy}`}
      title={a.title}
      meta={
        <>
          {a.kind} · {a.references.join(", ")} · Last updated {formatIsoDate(a.updated)}
        </>
      }
      body={a.body}
      sources={a.sources}
    />
  );
}
