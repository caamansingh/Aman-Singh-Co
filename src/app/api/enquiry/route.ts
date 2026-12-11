import { enquiryServices, firm } from "@/lib/content";
import { enquiryEmail, type Enquiry } from "@/lib/enquiry-email";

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
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

  // Hidden field that only automated spam fills in.
  if (input?.botcheck) return Response.json({ success: true });

  const enquiry: Enquiry = {
    name: oneLine(read("name", 100)),
    company: oneLine(read("company", 150)),
    email: read("email", 200),
    phone: oneLine(read("phone", 30)),
    service: read("service", 100),
    message: read("message", 5000),
  };
  const valid =
    enquiry.name &&
    /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(enquiry.email) &&
    enquiry.phone.replace(/\D/g, "").length >= 10 &&
    enquiryServices.includes(enquiry.service) &&
    enquiry.message;
  if (!valid) return Response.json({ success: false }, { status: 400 });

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
