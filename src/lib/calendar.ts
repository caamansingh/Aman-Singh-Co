// Standard statutory due dates. Dates can be extended by notification, may
// differ by State, and move to the next working day on holidays - confirm on
// the official portal.

export type DueCategory = "GST" | "TDS / TCS" | "Income Tax" | "PF / ESI" | "Company / LLP";

export const DUE_CATEGORIES: DueCategory[] = ["GST", "TDS / TCS", "Income Tax", "PF / ESI", "Company / LLP"];

export type DueDate = {
  date: Date;
  category: DueCategory;
  title: string;
  note?: string;
  /** Set when the firm has reviewed a government extension of this date. */
  revised?: boolean;
};

/**
 * Extensions reviewed by the firm. Key: "YYYY-MM-DD|title prefix".
 * Example: { "2027-01-20|GSTR-3B for Dec 2026": "2027-01-25" }
 */
export const REVISIONS: Record<string, string> = {};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const label = (year: number, month: number) => {
  const d = new Date(year, month, 1);
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

/** Quarter label for the quarter that ended in the month before `month`, e.g. "Oct-Dec 2026". */
const quarterLabel = (year: number, month: number) => {
  const end = new Date(year, month - 1, 1);
  const start = new Date(year, month - 3, 1);
  return `${MONTHS[start.getMonth()]}-${MONTHS[end.getMonth()]} ${end.getFullYear()}`;
};

const QUARTER_SHORT: Record<number, string> = { 0: "Oct-Dec", 3: "Jan-Mar", 6: "Apr-Jun", 9: "Jul-Sep" };

function datesForMonth(y: number, m: number): DueDate[] {
  const norm = new Date(y, m, 1);
  const year = norm.getFullYear();
  const month = norm.getMonth();
  const prev = label(year, month - 1);
  const at = (day: number) => new Date(year, month, day);
  const quarterEnd = month === 0 || month === 3 || month === 6 || month === 9; // month after quarter end
  const out: DueDate[] = [];

  // TDS / TCS deposit
  if (month === 3) {
    out.push({ date: at(7), category: "TDS / TCS", title: "TCS deposit for March" });
    out.push({ date: at(30), category: "TDS / TCS", title: "TDS deposit for March" });
  } else {
    out.push({ date: at(7), category: "TDS / TCS", title: `TDS and TCS deposit for ${prev}` });
  }

  // GST - monthly and QRMP
  out.push({ date: at(11), category: "GST", title: `GSTR-1 for ${prev}`, note: "Monthly filers." });
  if (quarterEnd) {
    out.push({ date: at(13), category: "GST", title: `GSTR-1 for ${quarterLabel(year, month)}`, note: "Quarterly filers under the QRMP scheme." });
    out.push({ date: at(18), category: "GST", title: `CMP-08 for ${quarterLabel(year, month)}`, note: "Composition dealers." });
    out.push({ date: at(22), category: "GST", title: `GSTR-3B for ${quarterLabel(year, month)}`, note: "Quarterly filers under QRMP - 22nd or 24th depending on the State." });
  } else {
    out.push({ date: at(13), category: "GST", title: `Invoice Furnishing Facility (IFF) for ${prev}`, note: "Optional, for quarterly filers under QRMP." });
    out.push({ date: at(25), category: "GST", title: `Monthly tax payment (PMT-06) for ${prev}`, note: "Quarterly filers under QRMP." });
  }
  out.push({ date: at(20), category: "GST", title: `GSTR-3B for ${prev}`, note: "Monthly filers." });
  if (month === 5) out.push({ date: at(30), category: "GST", title: "GSTR-4 annual return (composition dealers)" });
  if (month === 11) out.push({ date: at(31), category: "GST", title: "GSTR-9 annual return and GSTR-9C reconciliation", note: "For the preceding financial year." });

  // PF / ESI
  out.push({ date: at(15), category: "PF / ESI", title: `Provident Fund and ESI contributions for ${prev}` });

  // TDS / TCS statements and certificates. From tax year 2026-27 both statements share one date.
  if (quarterEnd && month !== 3) {
    // Jan-Mar statements are due in May instead (below).
    out.push({ date: at(31), category: "TDS / TCS", title: `Quarterly TDS and TCS statements (${QUARTER_SHORT[month]})` });
  }
  if (month === 4) out.push({ date: at(31), category: "TDS / TCS", title: "Quarterly TDS and TCS statements (Jan-Mar)" });
  const certs: Record<number, string> = {
    1: "TDS certificates for non-salary payments (Oct-Dec quarter)",
    5: "TDS certificates - salary (annual) and non-salary (Jan-Mar quarter)",
    7: "TDS certificates for non-salary payments (Apr-Jun quarter)",
    10: "TDS certificates for non-salary payments (Jul-Sep quarter)",
  };
  if (certs[month]) out.push({ date: at(15), category: "TDS / TCS", title: certs[month] });

  // Income tax
  const advance: Record<number, [string, string?]> = {
    5: ["Advance tax - 1st instalment (15%)"],
    8: ["Advance tax - 2nd instalment (45%)"],
    11: ["Advance tax - 3rd instalment (75%)"],
    2: ["Advance tax - final instalment (100%)", "Also the single instalment for taxpayers under presumptive taxation."],
  };
  if (advance[month]) out.push({ date: at(15), category: "Income Tax", title: advance[month][0], note: advance[month][1] });
  if (month === 6) out.push({ date: at(31), category: "Income Tax", title: "Income tax return - taxpayers without business income, not requiring audit" });
  if (month === 7) out.push({ date: at(31), category: "Income Tax", title: "Income tax return - business or profession, accounts not requiring audit", note: "Also partners of such firms." });
  if (month === 8) out.push({ date: at(30), category: "Income Tax", title: "Tax audit report" });
  if (month === 9) out.push({ date: at(31), category: "Income Tax", title: "Income tax return - companies and taxpayers requiring audit", note: "Audit report for transfer pricing cases is also due." });
  if (month === 10) out.push({ date: at(30), category: "Income Tax", title: "Income tax return - transfer pricing cases" });

  if (month === 11) out.push({ date: at(31), category: "Income Tax", title: "Belated income tax return - last date", note: "For the preceding year, with late fee and interest. Revising without a revision fee also closes today." });
  if (month === 2) out.push({ date: at(31), category: "Income Tax", title: "Revised income tax return - last date", note: "A fee applies to revisions filed after 31 December." });

  // Company / LLP
  if (month === 3) out.push({ date: at(30), category: "Company / LLP", title: "MSME half-yearly return (Oct-Mar)", note: "Companies with payments to micro and small enterprises outstanding beyond 45 days." });
  if (month === 4) out.push({ date: at(30), category: "Company / LLP", title: "LLP annual return (Form 11)" });
  if (month === 5) out.push({ date: at(30), category: "Company / LLP", title: "Return of deposits (DPT-3)" });
  if (month === 8) out.push({ date: at(30), category: "Company / LLP", title: "Last date to hold the Annual General Meeting", note: "Companies with a financial year ending 31 March." });
  if (month === 9) {
    out.push({ date: at(30), category: "Company / LLP", title: "Financial statements (AOC-4) and LLP Statement of Account & Solvency (Form 8)", note: "AOC-4 is due within 30 days of the AGM; date shown assumes an AGM on 30 September." });
    out.push({ date: at(31), category: "Company / LLP", title: "MSME half-yearly return (Apr-Sep)" });
  }
  if (month === 10) out.push({ date: at(29), category: "Company / LLP", title: "Company annual return (MGT-7 / MGT-7A)", note: "Due within 60 days of the AGM; date shown assumes an AGM on 30 September." });

  return out.map(applyRevision);
}

function iso(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function applyRevision(d: DueDate): DueDate {
  const key = Object.keys(REVISIONS).find((k) => {
    const [date, prefix] = k.split("|");
    return date === iso(d.date) && d.title.startsWith(prefix);
  });
  if (!key) return d;
  const [yy, mm, dd] = REVISIONS[key].split("-").map(Number);
  return { ...d, date: new Date(yy, mm - 1, dd), revised: true };
}

const categoryOrder = (c: DueCategory) => DUE_CATEGORIES.indexOf(c);

export function upcomingDueDates(from: Date, months = 3): DueDate[] {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const all: DueDate[] = [];
  for (let i = 0; i <= months; i++) all.push(...datesForMonth(from.getFullYear(), from.getMonth() + i));
  const end = new Date(from.getFullYear(), from.getMonth() + months + 1, 0);
  return all
    .filter((d) => d.date >= start && d.date <= end)
    .sort((a, b) => a.date.getTime() - b.date.getTime() || categoryOrder(a.category) - categoryOrder(b.category));
}

export function formatDate(d: Date) {
  return `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export const weekday = (d: Date) => WEEKDAYS[d.getDay()];

export function relativeDays(d: Date, from: Date) {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
  const days = Math.round((d.getTime() - a) / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}

/** A one-event iCalendar file, so a date can be saved to a phone or desktop calendar. */
export function icsFor(d: DueDate) {
  const day = iso(d.date).replace(/-/g, "");
  const next = new Date(d.date.getFullYear(), d.date.getMonth(), d.date.getDate() + 1);
  const esc = (s: string) => s.replace(/[\\,;]/g, (c) => "\\" + c);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aman Singh & Co//Compliance Calendar//EN",
    "BEGIN:VEVENT",
    `UID:${day}-${d.title.replace(/\W+/g, "-").slice(0, 40)}@amansinghco`,
    `DTSTAMP:${day}T000000Z`,
    `DTSTART;VALUE=DATE:${day}`,
    `DTEND;VALUE=DATE:${iso(next).replace(/-/g, "")}`,
    `SUMMARY:${esc(`${d.category}: ${d.title}`)}`,
    `DESCRIPTION:${esc(d.note ?? "Statutory due date. Confirm on the official portal.")}`,
    "BEGIN:VALARM",
    "TRIGGER:-P2D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(d.title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
