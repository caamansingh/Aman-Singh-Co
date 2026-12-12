"use client";

import { useState } from "react";
import { inr } from "@/lib/tax";
import { safe, splitTax } from "@/lib/gst-extra";
import { Layout, Note, NumberField, SelectField, Stat, Table, Workings } from "./parts";

type Service =
  | "gta5"
  | "legal"
  | "sponsorship"
  | "director"
  | "renting"
  | "security"
  | "import"
  | "unregistered";

const SERVICES: { value: Service; label: string; rate: string; hint: string }[] = [
  { value: "gta5", label: "Goods transport agency (GTA) - 5%", rate: "5", hint: "GTA has not opted to pay tax itself. From 22 September 2025 the 12% option is withdrawn; a GTA choosing 18% charges the tax itself." },
  { value: "legal", label: "Legal services by an advocate / firm of advocates", rate: "18", hint: "Recipient is a business entity with turnover above the exemption limit." },
  { value: "sponsorship", label: "Sponsorship services by a supplier other than a body corporate", rate: "18", hint: "Recipient is a body corporate or partnership firm. A body-corporate supplier charges GST itself." },
  { value: "director", label: "Services by a director to the company", rate: "18", hint: "Non-employee services of a director (e.g. sitting fees)." },
  { value: "renting", label: "Renting of commercial property by an unregistered person", rate: "18", hint: "Landlord unregistered, tenant registered (other than composition)." },
  { value: "security", label: "Security services by a non-body-corporate supplier", rate: "18", hint: "Recipient registered (other than composition)." },
  { value: "import", label: "Import of services", rate: "18", hint: "Always IGST, payable by the importer of services." },
  { value: "unregistered", label: "Purchase from an unregistered person (specified cases, s.9(4))", rate: "18", hint: "Only for notified goods/services and notified classes of recipients." },
];

const RATE_OPTIONS = [
  { value: "5", label: "5%" },
  { value: "12", label: "12% - supplies before 22 Sep 2025" },
  { value: "18", label: "18%" },
  { value: "28", label: "28% - supplies before 22 Sep 2025" },
  { value: "40", label: "40%" },
];

export default function GstRcm() {
  const [service, setService] = useState<Service>("legal");
  const [rate, setRate] = useState("18");
  const [value, setValue] = useState(100000);
  const [supply, setSupply] = useState<"intra" | "inter">("intra");
  const [itc, setItc] = useState<"yes" | "no">("yes");

  const info = SERVICES.find((s) => s.value === service) ?? SERVICES[0];
  const onService = (v: Service) => {
    setService(v);
    setRate(SERVICES.find((s) => s.value === v)?.rate ?? "18");
    if (v === "import") setSupply("inter");
  };

  const amount = safe(value);
  const r = Number(rate);
  const tax = (amount * r) / 100;
  const inter = service === "import" || supply === "inter";
  const split = splitTax(tax, inter);
  const itcAmount = itc === "yes" ? tax : 0;
  const netCost = tax - itcAmount;

  return (
    <Layout
      inputs={
        <>
          <SelectField
            label="Service / goods under reverse charge"
            value={service}
            onChange={onService}
            options={SERVICES.map(({ value: v, label }) => ({ value: v, label }))}
          />
          <NumberField label="Value of supply (₹)" value={value} onChange={setValue} />
          <SelectField label="GST rate" value={rate} onChange={setRate} options={RATE_OPTIONS} />
          {service === "import" ? (
            <p className="text-sm text-muted">Import of services is always an inter-state supply (IGST).</p>
          ) : (
            <SelectField
              label="Place of supply"
              value={supply}
              onChange={setSupply}
              options={[
                { value: "intra", label: "Within the state (CGST + SGST)" },
                { value: "inter", label: "Inter-state (IGST)" },
              ]}
            />
          )}
          <SelectField
            label="Used for taxable business supplies?"
            value={itc}
            onChange={setItc}
            options={[
              { value: "yes", label: "Yes - ITC available" },
              { value: "no", label: "No - exempt use / blocked u/s 17(5)" },
            ]}
          />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat primary label="RCM payable in cash" value={inr(tax, 2)} />
            <Stat label="ITC available afterwards" value={inr(itcAmount, 2)} />
            <Stat label="Net GST cost" value={inr(netCost, 2)} />
          </div>
          <Table
            head={["Tax head", "Payable in cash"]}
            rows={[
              [`CGST${inter ? "" : ` @ ${r / 2}%`}`, inr(split.cgst, 2)],
              [`SGST / UTGST${inter ? "" : ` @ ${r / 2}%`}`, inr(split.sgst, 2)],
              [`IGST${inter ? ` @ ${r}%` : ""}`, inr(split.igst, 2)],
              ["Total", inr(tax, 2)],
            ]}
          />
          <Workings
            lines={[
              `Tax under reverse charge = ${inr(amount, 2)} × ${r}% = ${inr(tax, 2)}`,
              `Paid through electronic cash ledger = ${inr(tax, 2)} (ITC cannot be used)`,
              itc === "yes"
                ? `ITC of ${inr(tax, 2)} claimable in the same GSTR-3B after payment`
                : "No ITC - tax paid is a cost",
            ]}
          />
          <Note>
            {info.hint} Tax under reverse charge is paid by the recipient in cash only (credit can be used only
            for &quot;output tax&quot;, which excludes reverse charge tax - s.2(82) and s.49(4)); it cannot be set off against the electronic credit ledger. Once paid, ITC is
            available to the recipient if the supply is used in the course of business for taxable supplies and is
            not blocked u/s 17(5). A self-invoice must be raised for supplies from unregistered persons. Rates and
            notified categories change from time to time - verify against Notification 13/2017-CT (Rate) as amended.
          </Note>
        </>
      }
    />
  );
}
