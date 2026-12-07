// Standard statutory due dates for monthly GST filers and non-government
// deductors. Dates can be extended by notification - confirm on the portal.

export type DueDate = {
  date: Date;
  category: "GST" | "TDS" | "Income Tax" | "ROC";
  title: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const monthName = (year: number, month: number) => {
  const d = new Date(year, month, 1);
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

function datesForMonth(y: number, m: number): DueDate[] {
  // month is 0-based and may overflow (12 = January next year).
  const norm = new Date(y, m, 1);
  const year = norm.getFullYear();
  const month = norm.getMonth();
  // "prev" is the period the return relates to.
  const prev = monthName(year, month - 1);
  const out: DueDate[] = [
    { date: new Date(year, month, 11), category: "GST", title: `GSTR-1 for ${prev}` },
    { date: new Date(year, month, 20), category: "GST", title: `GSTR-3B for ${prev}` },
  ];
  // TDS/TCS deposit: 7th of next month, except March deductions due 30 April.
  if (month === 3) {
    out.push({ date: new Date(year, 3, 7), category: "TDS", title: `TCS deposit for ${prev}` });
    out.push({ date: new Date(year, 3, 30), category: "TDS", title: `TDS deposit for ${prev}` });
  } else {
    out.push({ date: new Date(year, month, 7), category: "TDS", title: `TDS and TCS deposit for ${prev}` });
  }

  const advance: Record<number, string> = {
    5: "Advance tax - 1st instalment (15%)",
    8: "Advance tax - 2nd instalment (45%)",
    11: "Advance tax - 3rd instalment (75%)",
    2: "Advance tax - 4th instalment (100%)",
  };
  if (advance[month]) out.push({ date: new Date(year, month, 15), category: "Income Tax", title: advance[month] });

  const tdsReturn: Record<number, [number, string]> = {
    6: [31, "TDS return (24Q/26Q) for Q1"],
    9: [31, "TDS return (24Q/26Q) for Q2"],
    0: [31, "TDS return (24Q/26Q) for Q3"],
    4: [31, "TDS return (24Q/26Q) for Q4"],
  };
  if (tdsReturn[month]) {
    const [d, t] = tdsReturn[month];
    out.push({ date: new Date(year, month, d), category: "TDS", title: t });
  }

  if (month === 6) out.push({ date: new Date(year, 6, 31), category: "Income Tax", title: "ITR filing - non-audit cases" });
  if (month === 8) out.push({ date: new Date(year, 8, 30), category: "Income Tax", title: "Tax audit report (Form 3CA/3CB-3CD)" });
  if (month === 9) {
    out.push({ date: new Date(year, 9, 31), category: "Income Tax", title: "ITR filing - audit cases" });
    out.push({ date: new Date(year, 9, 30), category: "ROC", title: "AOC-4 - financial statements (AGM on 30 Sep)" });
  }
  if (month === 10) out.push({ date: new Date(year, 10, 29), category: "ROC", title: "MGT-7 - annual return (AGM on 30 Sep)" });
  if (month === 11) out.push({ date: new Date(year, 11, 31), category: "GST", title: "GSTR-9 / 9C annual return" });
  return out;
}

export function upcomingDueDates(from: Date, months = 3): DueDate[] {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const all: DueDate[] = [];
  for (let i = 0; i <= months; i++) {
    all.push(...datesForMonth(from.getFullYear(), from.getMonth() + i));
  }
  return all
    .map((d) => ({ ...d, date: new Date(d.date.getFullYear(), d.date.getMonth(), d.date.getDate()) }))
    .filter((d) => d.date >= start)
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

export function formatDate(d: Date) {
  return `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function relativeDays(d: Date, from: Date) {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
  const days = Math.round((d.getTime() - a) / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}
