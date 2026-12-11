"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { enquiryServices, firm } from "@/lib/content";

type Fields = { name: string; company: string; email: string; phone: string; service: string; message: string };
const empty: Fields = { name: "", company: "", email: "", phone: "", service: "", message: "" };

/**
 * Opens the visitor's mail app with the enquiry filled in. Until `firm.email`
 * is set, it tells the visitor nothing was sent. Swap this for a server action
 * or form service for direct submissions.
 */
export default function EnquiryForm() {
  const [f, setF] = useState<Fields>(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields | "consent", string>>>({});
  const [status, setStatus] = useState<"editing" | "opened" | "unavailable">("editing");

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF({ ...f, [k]: e.target.value });
    setErrors({ ...errors, [k]: undefined });
    setStatus("editing");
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
    if (!firm.email.includes("@")) {
      setStatus("unavailable");
      return;
    }
    window.location.href = `mailto:${firm.email}?subject=${encodeURIComponent(
      `Consultation enquiry - ${f.service}`,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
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
    <form onSubmit={submit} noValidate className="card space-y-5">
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
      {status === "unavailable" && (
        <p role="alert" className="text-sm text-red-700">
          Your enquiry has not been sent. Online enquiries are not available yet.
        </p>
      )}
      <button type="submit" className="rounded-md bg-royal px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-royal-dark">
        Submit
      </button>
    </form>
  );
}
