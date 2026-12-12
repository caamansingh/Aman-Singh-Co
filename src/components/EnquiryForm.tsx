"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { enquiryServices, firm } from "@/lib/content";
import { EMAIL_PATTERN, LIMITS } from "@/lib/enquiry-rules";

type Fields = { name: string; company: string; email: string; phone: string; service: string; message: string };
const empty: Fields = { name: "", company: "", email: "", phone: "", service: "", message: "" };

/**
 * Sends the enquiry through /api/enquiry (Resend), with Web3Forms as the backup.
 * Without `firm.web3formsKey` it opens the visitor's mail app instead.
 */
export default function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [f, setF] = useState<Fields>(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields | "consent", string>>>({});
  const [status, setStatus] = useState<"editing" | "sending" | "sent" | "failed" | "opened">("editing");
  const [botcheck, setBotcheck] = useState(false);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF({ ...f, [k]: e.target.value });
    setErrors({ ...errors, [k]: undefined });
    setStatus("editing");
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const errs: typeof errors = {};
    if (!f.name.trim()) errs.name = "Enter your name";
    if (!EMAIL_PATTERN.test(f.email.trim())) errs.email = "Enter a valid email";
    if (f.phone.replace(/\D/g, "").length < 10) errs.phone = "Enter a 10-digit contact number";
    if (!f.service) errs.service = "Select a service";
    if (!f.message.trim()) errs.message = "Describe your requirement";
    if (!consent) errs.consent = "Consent is required to respond to your enquiry";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const body = [
      `Name: ${f.name}`,
      `Business: ${f.company || "-"}`,
      `Email: ${f.email}`,
      `Phone: ${f.phone}`,
      `Service: ${f.service}`,
      "",
      f.message,
    ].join("\n");
    const subject = `Website enquiry - ${f.service}`;

    if (!firm.web3formsKey) {
      window.location.assign(`mailto:${firm.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      await send(subject);
      setF(empty);
      setConsent(false);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  /** The firm's own route first (themed email); Web3Forms if that is unavailable. */
  async function send(subject: string) {
    const post = (url: string, data: object) =>
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });

    const own = await post("/api/enquiry", { ...f, botcheck }).catch(() => null);
    if (own?.ok) return;
    // Rejected input or too many attempts: do not send it round through the backup.
    if (own?.status === 400 || own?.status === 429) throw new Error("Enquiry not accepted");

    const res = await post("https://api.web3forms.com/submit", {
      access_key: firm.web3formsKey,
      subject,
      from_name: `${firm.name} website`,
      botcheck,
      name: f.name,
      business: f.company || "-",
      email: f.email,
      phone: f.phone,
      service: f.service,
      message: f.message,
    });
    const data: { success?: boolean } = await res.json();
    if (!res.ok || !data.success) throw new Error("Enquiry not accepted");
  }

  if (status === "sent") {
    return (
      <div className="card" role="status">
        <p className="t-sub">Enquiry sent.</p>
        <p className="t-body mt-3">The firm will reply on the email or phone number you shared.</p>
        <button type="button" className="t-body mt-5 underline" onClick={() => setStatus("editing")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  if (status === "opened") {
    return (
      <div className="card" role="status">
        <p className="t-sub">One more step.</p>
        <p className="t-body mt-3">
          Your enquiry has not been sent yet. Press Send in the email window that opens. If nothing opens, email us at{" "}
          <a href={`mailto:${firm.email}`} className="underline">
            {firm.email}
          </a>
          .
        </p>
        <button type="button" className="t-body mt-5 underline" onClick={() => setStatus("editing")}>
          Back to the form
        </button>
      </div>
    );
  }

  const err = (k: keyof typeof errors) =>
    errors[k] ? <span className="mt-1 block text-xs text-red-700">{errors[k]}</span> : null;

  return (
    <form onSubmit={submit} noValidate className={compact ? "space-y-4" : "card space-y-5"}>
      <div className={compact ? "grid gap-4" : "grid gap-5 sm:grid-cols-2"}>
        <label className="block">
          <span className="label">Name *</span>
          <input className="field" value={f.name} onChange={set("name")} autoComplete="name" maxLength={LIMITS.name} />
          {err("name")}
        </label>
        <label className="block">
          <span className="label">Business / company name</span>
          <input className="field" value={f.company} onChange={set("company")} autoComplete="organization" maxLength={LIMITS.company} />
        </label>
        <label className="block">
          <span className="label">Email *</span>
          <input className="field" type="email" value={f.email} onChange={set("email")} autoComplete="email" maxLength={LIMITS.email} />
          {err("email")}
        </label>
        <label className="block">
          <span className="label">Contact number *</span>
          <input className="field" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" maxLength={LIMITS.phone} />
          {err("phone")}
        </label>
      </div>
      <label className="block">
        <span className="label">Service required *</span>
        <select className="field" value={f.service} onChange={set("service")}>
          <option value="">Select a service</option>
          {enquiryServices.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {err("service")}
      </label>
      <label className="block">
        <span className="label">Brief description of requirement *</span>
        <textarea className="field min-h-36" value={f.message} onChange={set("message")} maxLength={LIMITS.message} />
        <span className="t-fine mt-1 block">
          {f.message.length} / {LIMITS.message} characters
        </span>
        {err("message")}
      </label>
      <label className="t-body flex gap-3">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 accent-[#14213d]"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setErrors({ ...errors, consent: undefined });
          }}
        />
        <span>
          I consent to the firm storing these details to respond to my enquiry, as described in the{" "}
          <Link href="/privacy" className="underline">
            privacy notice
          </Link>
          . I understand that submitting this form does not create a client relationship.
        </span>
      </label>
      {err("consent")}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
      />
      {status === "failed" && (
        <p role="alert" className="text-sm text-red-700">
          Your enquiry could not be sent. Please try again, or email{" "}
          <a href={`mailto:${firm.email}`} className="underline">
            {firm.email}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-md bg-royal px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-royal-dark disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
