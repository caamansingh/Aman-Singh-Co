import { firm } from "@/lib/content";

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Mail apps load images by full web address. ICAI requires the logo on white, in its original proportions.
const LOGO = "https://caamansingh.com/ca-india-logo.png";
const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

function row(label: string, value: string) {
  return `<tr>
<td style="padding:12px 16px 12px 0;border-bottom:1px solid #ece7da;font:600 11px ${SANS};letter-spacing:1.2px;text-transform:uppercase;color:#7d6d54;vertical-align:top;width:110px">${label}</td>
<td style="padding:12px 0;border-bottom:1px solid #ece7da;font:15px/1.5 ${SANS};color:#292d39;vertical-align:top;word-break:break-word">${value}</td>
</tr>`;
}

/** The notification sent to the firm. Tables and inline styles, so mail apps render it. */
export function enquiryEmail(e: Enquiry) {
  const dial = e.phone.replace(/[^\d+]/g, "");
  const link = (href: string, text: string) => `<a href="${href}" style="color:#364a82">${text}</a>`;
  const replyHref = `mailto:${encodeURIComponent(e.email).replace("%40", "@")}?subject=${encodeURIComponent(
    `Your enquiry to ${firm.name}`,
  )}`;

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f5f3ef">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f3ef"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e1e1e4;border-radius:16px;overflow:hidden">
<tr><td bgcolor="#1b2340" style="background:#1b2340;background-image:linear-gradient(135deg,#101629,#1b2340 48%,#2a3763);padding:28px 32px">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td bgcolor="#ffffff" style="background:#ffffff;border-radius:12px;padding:8px 10px;line-height:0;vertical-align:middle">
<img src="${LOGO}" width="75" height="56" alt="CA India" style="display:block;border:0;width:75px;height:56px">
</td>
<td style="padding-left:18px;vertical-align:middle">
<div style="font:600 26px ${SERIF};color:#ffffff">${escape(firm.name)}</div>
<div style="margin-top:4px;font:600 11px ${SANS};letter-spacing:2px;text-transform:uppercase;color:#ecdcb4">${escape(firm.tagline)}</div>
</td>
</tr></table>
</td></tr>
<tr><td bgcolor="#c9a96a" style="height:4px;line-height:4px;font-size:0;background:#c9a96a">&nbsp;</td></tr>
<tr><td style="padding:28px 32px 8px">
<div style="font:600 22px ${SERIF};color:#292d39">New website enquiry</div>
<div style="margin-top:6px;font:14px/1.5 ${SANS};color:#6f7178">${escape(e.name)} has asked about <strong style="color:#292d39">${escape(e.service)}</strong>.</div>
</td></tr>
<tr><td style="padding:8px 32px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("Name", escape(e.name))}
${row("Business", escape(e.company || "-"))}
${row("Email", link(replyHref, escape(e.email)))}
${row("Phone", link(`tel:${dial}`, escape(e.phone)))}
${row("Service", escape(e.service))}
</table>
</td></tr>
<tr><td style="padding:22px 32px 0">
<div style="font:600 11px ${SANS};letter-spacing:1.2px;text-transform:uppercase;color:#7d6d54">Message</div>
<div style="margin-top:8px;padding:16px 18px;background:#faf7f0;border-left:4px solid #c9a96a;border-radius:8px;font:15px/1.6 ${SANS};color:#292d39;white-space:pre-wrap;word-break:break-word">${escape(e.message)}</div>
</td></tr>
<tr><td style="padding:26px 32px 30px">
<a href="${replyHref}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 24px;background:#c9a96a;border-radius:999px;font:600 14px ${SANS};color:#101629;text-decoration:none">Reply by email</a>
<a href="tel:${dial}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 24px;border:1px solid #1b2340;border-radius:999px;font:600 14px ${SANS};color:#1b2340;text-decoration:none">Call</a>
</td></tr>
<tr><td style="padding:16px 32px;background:#f5f3ef;border-top:1px solid #e1e1e4;font:12px/1.6 ${SANS};color:#6f7178">
Sent from the enquiry form on the ${escape(firm.name)} website. The sender consented to the firm storing these details to respond.
</td></tr>
</table>
</td></tr></table>
</body></html>`;

  const text = [
    "New website enquiry",
    "",
    `Name: ${e.name}`,
    `Business: ${e.company || "-"}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    `Service: ${e.service}`,
    "",
    e.message,
  ].join("\n");

  return { html, text };
}
