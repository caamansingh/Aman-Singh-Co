// Published content for the Knowledge Centre, Insights and the Regulatory Desk.
//
// Add an entry only after it has been verified against the official source and
// approved by a reviewer. Entries appear on the site after the next deploy.
// `body` is a list of paragraphs; a paragraph starting with "## " is a heading.

export type ContentKind = "Statutory provision" | "Official guidance" | "Professional opinion";

export type Source = { label: string; url: string };

export const KNOWLEDGE_CATEGORIES = [
  "Direct Tax",
  "GST",
  "Companies Act & Corporate Law",
  "FEMA & RBI",
  "SEBI & Capital Markets",
  "Gems & Jewellery",
] as const;

export const FINANCIAL_YEARS = ["FY 2026-27", "FY 2025-26", "FY 2024-25"] as const;

export type KnowledgeArticle = {
  slug: string;
  title: string;
  category: (typeof KNOWLEDGE_CATEGORIES)[number];
  fy: (typeof FINANCIAL_YEARS)[number];
  /** Act, section, rule, notification or circular references, used by search. */
  references: string[];
  kind: ContentKind;
  summary: string;
  body: string[];
  sources: Source[];
  /** ISO date, e.g. "2026-12-01". */
  updated: string;
};

export const INSIGHT_CATEGORIES = ["Gems & Jewellery", "CFO Advisory", "Direct Tax", "GST", "Corporate Law"] as const;

export type Insight = {
  slug: string;
  title: string;
  category: (typeof INSIGHT_CATEGORIES)[number];
  summary: string;
  body: string[];
  sources?: Source[];
  /** ISO date */
  published: string;
};

export const AUTHORITIES = [
  "CBDT",
  "CBIC",
  "GST Council",
  "MCA",
  "RBI",
  "SEBI",
  "DGFT",
  "Customs",
  "Ministry of Finance",
  "Industry",
] as const;

export type RegulatoryUpdate = {
  id: string;
  authority: (typeof AUTHORITIES)[number];
  title: string;
  /** e.g. "Notification No. 12/2026-Central Tax" */
  reference: string;
  summary: string;
  /** ISO dates, shown separately */
  published: string;
  effective?: string;
  source: Source;
  /** Superseded or withdrawn items are hidden from the current list. */
  status?: "current" | "superseded" | "withdrawn";
};

export const knowledgeArticles: KnowledgeArticle[] = [];

export const insights: Insight[] = [];

export const regulatoryUpdates: RegulatoryUpdate[] = [];

export function formatIsoDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
