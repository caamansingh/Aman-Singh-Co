// Checks the figures visitors see. Run with: npm test
import assert from "node:assert/strict";
import test from "node:test";
import { upcomingDueDates } from "../src/lib/calendar.ts";
import { compositionTax, GST_RATES } from "../src/lib/gst-extra.ts";
import { hraAtHalfSalary, hraExemption } from "../src/lib/tax-extra.ts";
import { computeTax } from "../src/lib/tax.ts";

const tax = (taxable, regime = "new") => computeTax(taxable, regime, { salaried: false }).total;

test("new regime: rebate and its marginal relief", () => {
  assert.equal(tax(1200000), 0);
  assert.equal(tax(1210000), 10400);
});

test("surcharge marginal relief just above each threshold", () => {
  assert.equal(tax(5000000), 1123200);
  assert.equal(tax(5100000), 1227200);
  for (const threshold of [5000000, 10000000, 20000000]) {
    assert.ok(tax(threshold + 1000) - tax(threshold) <= 1040, `jump at ${threshold}`);
  }
});

test("HRA: four more cities get 50% from tax year 2026-27", () => {
  assert.equal(hraAtHalfSalary("new4", "2026-27"), true);
  assert.equal(hraAtHalfSalary("new4", "2025-26"), false);
  assert.equal(hraExemption(720000, 0, 360000, 480000, true).exempt, 360000);
});

test("diamond GST rates", () => {
  const label = (value) => GST_RATES.find((r) => r.value === value).label;
  assert.match(label("1.5"), /cut and polished/);
  assert.match(label("0.25"), /rough/);
});

test("composition lapses on crossing the limit", () => {
  assert.deepEqual(compositionTax(20000000, 15000000, 1, 18), { within: 15000000, excess: 5000000, tax: 1050000, lapses: true });
});

test("calendar: return deadlines and TCS statements", () => {
  const titles = (date) => upcomingDueDates(new Date(2026, 11, 12), 5).filter((d) => d.date.toDateString() === date.toDateString()).map((d) => d.title);
  assert.ok(titles(new Date(2026, 11, 31)).some((t) => t.startsWith("Belated income tax return")));
  assert.ok(titles(new Date(2027, 0, 31)).some((t) => t.startsWith("Quarterly TDS and TCS statements")));
  assert.ok(titles(new Date(2027, 2, 31)).some((t) => t.startsWith("Revised income tax return")));
  assert.equal(titles(new Date(2027, 0, 15)).some((t) => t.includes("TCS statement")), false);
});
