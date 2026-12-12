// Income-tax section numbers. Tax year 2026-27 onwards falls under the Income-tax Act, 2025.
// Mapping taken from published concordances; re-check against the Act after each amendment.
import type { TaxYear } from "./tax";

const NEW_ACT: Record<string, string> = {
  "10(13A)": "11 (Sch. III)",
  "24(a)": "22(1)(a)",
  "24(b)": "22(1)(b)",
  "44AB": "63",
  "44AD": "58",
  "44ADA": "58",
  "50AA": "76",
  "54": "82",
  "54EC": "85",
  "54F": "86",
  "80C": "123",
  "80CCD(1B)": "124(3)",
  "80CCD(2)": "124",
  "80D": "126",
  "80E": "129",
  "80G": "133",
  "80TTA": "153",
  "80TTB": "153",
  "87A": "156",
  "111A": "196",
  "112": "197",
  "112A": "198",
  "234A": "423",
  "234B": "424",
  "234C": "425",
};

/** The section number that applies in a year, given its number under the 1961 Act. */
export const sec = (year: TaxYear, old: string) => (Number(year.slice(0, 4)) >= 2026 ? (NEW_ACT[old] ?? old) : old);
