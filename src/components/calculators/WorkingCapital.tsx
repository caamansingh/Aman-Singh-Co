"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { safeDiv, times } from "@/lib/calc-extra";
import { Layout, Note, NumberField, Stat, Table } from "./parts";

export default function WorkingCapital() {
  const [cash, setCash] = useState(1500000);
  const [receivables, setReceivables] = useState(6000000);
  const [inventory, setInventory] = useState(12000000);
  const [otherCa, setOtherCa] = useState(800000);
  const [payables, setPayables] = useState(5000000);
  const [borrowings, setBorrowings] = useState(6000000);
  const [otherCl, setOtherCl] = useState(700000);

  const ca = cash + receivables + inventory + otherCa;
  const cl = payables + borrowings + otherCl;
  const nwc = ca - cl;
  const current = safeDiv(ca, cl);
  const quick = safeDiv(ca - inventory, cl);

  let reading: string;
  if (cl === 0) reading = "No current liabilities entered, so the ratios cannot be worked out.";
  else if (current < 1)
    reading = "Current liabilities exceed current assets — short-term obligations are not covered and liquidity is tight.";
  else if (current < 1.33)
    reading = "Current assets only just cover current liabilities. Banks commonly look for a current ratio of about 1.33 for working-capital limits.";
  else reading = "Current assets comfortably cover current liabilities.";
  if (cl > 0 && quick < 1)
    reading += ` The quick ratio of ${times(quick)} shows reliance on inventory to meet obligations — usual for jewellery businesses, where stock is a large share of assets, but watch slow-moving stock.`;

  return (
    <Layout
      inputs={
        <>
          <p className="text-xs font-medium tracking-[0.14em] text-ink uppercase">Current assets</p>
          <NumberField label="Cash and bank (₹)" value={cash} onChange={setCash} />
          <NumberField label="Trade receivables (₹)" value={receivables} onChange={setReceivables} />
          <NumberField label="Inventory (₹)" value={inventory} onChange={setInventory} />
          <NumberField label="Other current assets (₹)" value={otherCa} onChange={setOtherCa} />
          <p className="text-xs font-medium tracking-[0.14em] text-ink uppercase">Current liabilities</p>
          <NumberField label="Trade payables (₹)" value={payables} onChange={setPayables} />
          <NumberField label="Short-term borrowings (₹)" value={borrowings} onChange={setBorrowings} />
          <NumberField label="Other current liabilities (₹)" value={otherCl} onChange={setOtherCl} />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="Net working capital" value={inr(nwc)} />
            <Stat label="Current ratio" value={times(current)} />
            <Stat label="Quick ratio" value={times(quick)} />
          </div>
          <Table
            head={["Item", "Amount"]}
            rows={[
              ["Total current assets", inr(ca)],
              ["Less: inventory (for quick ratio)", inr(inventory)],
              ["Quick assets", inr(ca - inventory)],
              ["Total current liabilities", inr(cl)],
              ["Net working capital", inr(nwc)],
            ]}
          />
          <Note>{reading}</Note>
        </>
      }
    />
  );
}
