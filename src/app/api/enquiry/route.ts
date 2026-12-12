import { enquiryServices, firm } from "@/lib/content";
import { EMAIL_PATTERN, LIMITS } from "@/lib/enquiry-rules";
import { enquiryEmail, type Enquiry } from "@/lib/enquiry-email";

// Best-effort flood guard: counts are per server instance. A Vercel Firewall rate-limit rule is the firm limit.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.size > 1000) recent.clear();
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

/**
 * Emails an enquiry to the firm through Resend. Needs the RESEND_API_KEY
 * environment variable; without it this answers 503 and the form uses its backup.
 *
 * `onboarding@resend.dev` can only deliver to the address that owns the Resend
 * account. To send from the firm's own domain, verify it in Resend and set
 * ENQUIRY_FROM, e.g. "Aman Singh & Co <enquiry@caamansingh.com>".
 */
export async function POST(request: Request) {
  const input: Record<string, unknown> = await request.json().catch(() => ({}));
  const read = (key: string, max: number) => {
    const value = input?.[key];
    const text = typeof value === "string" ? value.trim() : "";
    // Over-long input is rejected, never silently cut.
    return text.length > max ? "" : text;
  };
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

  // Hidden field that only automated spam fills in.
  if (input?.botcheck) return Response.json({ success: true });

  const company = read("company", LIMITS.company);
  if (typeof input?.company === "string" && input.company.trim() && !company) {
    return Response.json({ success: false }, { status: 400 });
  }

  const enquiry: Enquiry = {
    name: oneLine(read("name", LIMITS.name)),
    company: oneLine(company),
    email: read("email", LIMITS.email),
    phone: oneLine(read("phone", LIMITS.phone)),
    service: read("service", 100),
    message: read("message", LIMITS.message),
  };
  const valid =
    enquiry.name &&
    EMAIL_PATTERN.test(enquiry.email) &&
    enquiry.phone.replace(/\D/g, "").length >= 10 &&
    enquiryServices.includes(enquiry.service) &&
    enquiry.message;
  if (!valid) return Response.json({ success: false }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return Response.json({ success: false }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ success: false }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM || `${firm.name} Website <onboarding@resend.dev>`,
      to: [firm.email],
      reply_to: enquiry.email,
      subject: `New enquiry from ${enquiry.name} - ${enquiry.service}`,
      ...enquiryEmail(enquiry),
    }),
  }).catch(() => null);

  if (!res?.ok) {
    console.error("Resend rejected the enquiry email", res?.status, await res?.text());
    return Response.json({ success: false }, { status: 502 });
  }
  return Response.json({ success: true });
}
