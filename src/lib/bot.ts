// The website help bot. Answers come only from the firm's own site content: no AI, no tax advice.
// A typed question leaves the browser only through WhatsApp (see whatsappLink).
import { calculators } from "@/lib/calculators";
import { relativeDays, upcomingDueDates } from "@/lib/calendar";
import { cfoServices, firm, jewelleryPillars, services } from "@/lib/content";

export type BotLink = { label: string; href: string };
/** One line of a structured reply. `date` draws a calendar tile; `label` heads a contact detail. */
export type BotItem = { title: string; detail?: string; label?: string; href?: string; date?: { day: string; month: string } };
export type BotReply = { text: string; items?: BotItem[]; note?: string; links?: BotLink[]; enquiry?: boolean; smallTalk?: boolean; unanswered?: boolean };

/** Opens WhatsApp with the visitor's question typed in; they still have to press send there. */
export const whatsappLink = (question: string) =>
  firm.whatsapp ? `https://wa.me/${firm.whatsapp}?text=${encodeURIComponent(`Hello ${firm.name}, ${question}`)}` : "";

export const TOPICS = ["Services", "Upcoming due dates", "Calculators", "Contact details", "Send an enquiry"];

const SKIP = new Set(["calculator", "calculators", "calculate", "the", "for", "and", "how", "can", "you", "what", "need", "want", "with", "about", "please"]);

const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !SKIP.has(w));

function findCalculators(query: string): BotLink[] {
  const asked = words(query);
  return calculators
    .map((c) => {
      const title = words(c.title);
      return { c, score: asked.filter((w) => title.includes(w)).length };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ c }) => ({ label: c.title, href: `/calculators/${c.slug}` }));
}

export function botReply(input: string, today: Date): BotReply {
  const q = input.toLowerCase();
  const has = (pattern: RegExp) => pattern.test(q);

  if (has(/\b(enquiry|enquire|inquiry|appointment|call ?back|consult(ation)?|meet(ing)?|hire|engage)\b/))
    return { text: "Fill in your details below and the enquiry goes to the firm.", enquiry: true };

  if (has(/\b(contact|address|office|phone|mobile|e-?mail|location|located|where|reach)\b/))
    return {
      text: `${firm.name}, ${firm.tagline}`,
      items: [
        { label: "Office", title: firm.address },
        { label: "Phone", title: firm.phone, href: `tel:${firm.phone.replace(/[^+\d]/g, "")}` },
        { label: "Email", title: firm.email, href: `mailto:${firm.email}` },
      ],
      links: [{ label: "Contact page", href: "/contact" }],
    };

  if (has(/\b(due|dates?|deadline|calendar|last day)\b/)) {
    const next = upcomingDueDates(today, 2).slice(0, 5);
    return {
      text: "Next statutory due dates",
      items: next.map((d) => ({
        title: d.title,
        detail: relativeDays(d.date, today),
        date: { day: String(d.date.getDate()).padStart(2, "0"), month: d.date.toLocaleString("en-IN", { month: "short" }) },
      })),
      note: "Dates can be extended by notification.",
      links: [{ label: "Full compliance calendar", href: "/compliance-calendar" }],
    };
  }

  if (has(/\b(fees?|charges?|cost of (your )?services?|quotation|pricing)\b/))
    return { text: "Fees depend on the scope of work. Send an enquiry and the firm will respond.", enquiry: true };

  if (has(/\bcalculators?\b|\bcalculate\b|\bcompute\b/)) {
    const links = findCalculators(q);
    return links.length
      ? { text: "These calculators may help:", links }
      : { text: `There are ${calculators.length} calculators for income tax, GST, loans and jewellery costing.`, links: [{ label: "All calculators", href: "/calculators" }] };
  }

  if (has(/\b(cfo|mis|budget(ing)?|cash ?flow|controller)\b/))
    return { text: "CFO advisory includes", items: cfoServices.map((s) => ({ title: s.title })), links: [{ label: "CFO Advisory", href: "/cfo-advisory" }] };

  if (has(/\b(jewell?ery|jewell?ers?|gold|diamonds?|gems?|karigar)\b/))
    return {
      text: "Gems & jewellery work covers",
      items: jewelleryPillars.map((p) => ({ title: p.title })),
      links: [{ label: "Gems & Jewellery", href: "/gems-and-jewellery" }, ...findCalculators(q).slice(0, 2)],
    };

  if (has(/\b(services?|audit|gst|tax|roc|companies|company|fema|advisory)\b/))
    return {
      text: "The firm's areas of service",
      items: services.map((s) => ({ title: s.title, href: `/services#${s.id}` })),
      note: "I cannot give tax advice here. For your own case, send an enquiry.",
      links: [{ label: "Services", href: "/services" }, ...findCalculators(q).slice(0, 2)],
    };

  if (has(/^\s*(hi|hello|hey|namaste)\b/)) return { text: "Hello. Choose a topic below or type your question.", smallTalk: true };

  const links = findCalculators(q);
  if (links.length) return { text: "These calculators may help:", links };

  return { text: "I cannot answer that here. You can put your question to the firm directly.", enquiry: true, unanswered: true };
}
