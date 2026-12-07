"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { enquiryServices, firm } from "@/lib/content";

type Fields = { name: string; company: string; email: string; phone: string; service: string; message: string };
const empty: Fields = { name: "", company: "", email: "", phone: "", service: "", message: "" };

/**
 * Opens the visitor's mail app with the enquiry filled in. Swap this for a
 * server action or form service once the firm's email is configured.
 */
export default function EnquiryForm() {
  const [f, setF] = useState<Fields>(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields | "consent", string>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF({ ...f, [k]: e.target.value });
    setErrors({ ...errors, [k]: undefined });
  };

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!f.name.trim()) errs.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) errs.email = "Enter a valid email";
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
    if (firm.email.includes("@")) {
      window.location.href = `mailto:${firm.email}?subject=${encodeURIComponent(
        `Consultation enquiry - ${f.service}`,
      )}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border-t-4 border-ink bg-white p-8">
        <p className="font-serif text-3xl text-ink">Thank you.</p>
        <p className="mt-3">Your enquiry has been prepared. The firm will respond personally.</p>
      </div>
    );
  }

  const err = (k: keyof typeof errors) =>
    errors[k] ? <span className="mt-1 block text-xs text-red-700">{errors[k]}</span> : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-5 bg-white p-6 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="label">Name *</span>
          <input className="field" value={f.name} onChange={set("name")} autoComplete="name" />
          {err("name")}
        </label>
        <label className="block">
          <span className="label">Business / company name</span>
          <input className="field" value={f.company} onChange={set("company")} autoComplete="organization" />
        </label>
        <label className="block">
          <span className="label">Email *</span>
          <input className="field" type="email" value={f.email} onChange={set("email")} autoComplete="email" />
          {err("email")}
        </label>
        <label className="block">
          <span className="label">Contact number *</span>
          <input className="field" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" />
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
        <textarea className="field min-h-36" value={f.message} onChange={set("message")} />
        {err("message")}
      </label>
      <label className="flex gap-3 text-sm">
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
      <button type="submit" className="bg-ink px-7 py-3.5 text-sm font-medium text-white hover:bg-ink-soft">
        Submit enquiry →
      </button>
    </form>
  );
}
