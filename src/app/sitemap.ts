import type { MetadataRoute } from "next";
import { calculators } from "@/lib/calculators";
import { firm } from "@/lib/content";

const pages = [
  "",
  "/about",
  "/services",
  "/gems-and-jewellery",
  "/cfo-advisory",
  "/calculators",
  "/compliance-calendar",
  "/knowledge-centre",
  "/regulatory-updates",
  "/insights",
  "/contact",
  "/disclaimer",
  "/privacy",
];

/** The list of pages given to search engines, served at /sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...calculators.map((c) => `/calculators/${c.slug}`)].map((path) => ({
    url: `${firm.url}${path}`,
  }));
}
