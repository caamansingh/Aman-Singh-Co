import Link from "next/link";
import type { ReactNode } from "react";

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "What happens after I send an enquiry?",
    a: "Each enquiry is read personally by the firm. You will receive a reply on the email or phone number you share, setting out how the firm can help and the next step.",
  },
  {
    q: "What should I include in my enquiry?",
    a: "A short description of the requirement, the type of entity (individual, firm, LLP or company), the financial year involved and any deadline or notice date. Do not send documents until the firm asks for them.",
  },
  {
    q: "Is the information I share kept confidential?",
    a: (
      <>
        Yes. Details you share are used only to respond to your enquiry. See the{" "}
        <Link href="/privacy" className="font-semibold text-royal underline">
          privacy notice
        </Link>{" "}
        for how information is handled.
      </>
    ),
  },
  {
    q: "Can I rely on the calculators for filing?",
    a: "The calculators give indicative results with the workings shown. Verify the figures against the applicable law and the official portal, or ask the firm to review them, before you file or pay.",
  },
];

/** Accordion of common questions; works without JavaScript. */
export default function Faq() {
  return (
    <div className="space-y-3">
      {FAQS.map((f) => (
        <details key={f.q} className="group rounded-xl border border-line bg-white open:border-royal">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-haze text-royal transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="t-body px-6 pb-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
