import { insights, knowledgeArticles, regulatoryUpdates } from "@/content/library";

export const firm = {
  name: "Aman Singh & Co",
  tagline: "Chartered Accountants",
  /** The website's main address, used for search engines. */
  url: "https://caamansingh.com",
  principal: "CA Aman Kumar Singh",
  principalTitle: "Chartered Accountant",
  icaiNo: "640579",
  /** ICAI Firm Registration No. Mandatory for a firm; shown once filled in. */
  frn: "163766W",
  // As per the ICAI firm card dated 11 Dec 2026; keep in step with ICAI records.
  address: "C 703, Rishabh Platinum, Sector 5, Padmavati Nagar, Virar, Maharashtra 401303",
  email: "caamansingh01@gmail.com",
  phone: "+91 90441 86357",
  /** The proprietor's LinkedIn profile. */
  linkedin: "https://www.linkedin.com/in/ca-aman-kumar-singh",
  /**
   * Access key from web3forms.com, which emails enquiry-form submissions to the address it was issued to.
   * It is meant to be public. Empty: the form opens the visitor's mail app instead.
   */
  web3formsKey: "e2831205-3e2e-43fb-b463-b85fd2914cfe",
  /** WhatsApp number in international format without "+", e.g. "919800000000". Empty hides the button. */
  whatsapp: "919044186357",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gems-and-jewellery", label: "Gems & Jewellery" },
  { href: "/cfo-advisory", label: "CFO Advisory" },
  { href: "/calculators", label: "Calculators" },
];

// Library pages are listed only once they have something published.
export const resources = [
  { href: "/knowledge-centre", label: "Knowledge Centre", note: "Tax and regulatory library", count: knowledgeArticles.length },
  { href: "/regulatory-updates", label: "Regulatory Updates", note: "Notifications and circulars", count: regulatoryUpdates.length },
  { href: "/insights", label: "Insights", note: "Articles from practice", count: insights.length },
  { href: "/compliance-calendar", label: "Compliance Calendar", note: "Statutory due dates", count: 1 },
].filter((r) => r.count > 0);

export type Service = {
  id: string;
  title: string;
  summary: string;
  items: string[];
};

export const services: Service[] = [
  {
    id: "direct-tax",
    title: "Direct Taxation",
    summary:
      "Income-tax planning, compliance, assessments and representation before tax authorities and appellate tribunals.",
    items: [
      "Income Tax Return Filing",
      "Corporate and Individual Tax Planning",
      "Tax Assessments and Appeals",
      "TDS and TCS Compliance",
    ],
  },
  {
    id: "gst",
    title: "GST Advisory and Compliance",
    summary:
      "GST registration, returns, reconciliations, refunds and representation in GST proceedings.",
    items: [
      "GST Registration",
      "GST Return Filing",
      "GST Reconciliation",
      "Input Tax Credit Advisory",
    ],
  },
  {
    id: "corporate",
    title: "Corporate Compliance",
    summary:
      "Structuring and ongoing compliance under the Companies Act and allied corporate regulations.",
    items: [
      "Companies Act Compliance",
      "ROC Filings",
      "Incorporation and Business Structuring",
      "Corporate Governance",
    ],
  },
  {
    id: "fema",
    title: "FEMA and International Taxation",
    summary:
      "Cross-border transactions, foreign exchange regulation and international tax considerations.",
    items: [
      "Foreign Remittances",
      "Export and Import Compliance",
      "FEMA Advisory",
      "International Taxation",
    ],
  },
  {
    id: "advisory",
    title: "Financial Advisory and Management Consultancy",
    summary: "Financial advisory and management consultancy for businesses.",
    items: [
      "Financial Planning",
      "Business Valuation",
      "Working Capital Management",
      "Budgeting and Forecasting",
      "MIS Reporting",
      "Profitability Analysis",
      "Cost Optimisation",
      "Internal Financial Controls",
      "Business Process Improvements",
    ],
  },
  {
    id: "audit",
    // Neutral on purpose: audit work is reserved for CAs and is named only when a visitor asks.
    title: "Other professional services",
    summary:
      "Audit and attestation services.",
    items: ["Statutory Audit", "Tax Audit", "Internal Audit", "Stock Audit"],
  },
];

export const jewelleryPillars = [
  {
    title: "Manufacturing Financial Management",
    items: [
      "Gold and Diamond Inventory Management",
      "Gold Loss and Recovery Accounting",
      "Job Work Accounting",
      "Karigar and Labour Costing",
      "Manufacturing Cost Sheets",
      "Product-wise Profitability",
      "Wastage and Process Loss Analysis",
      "Work-in-Progress Valuation",
      "Inventory Reconciliation",
    ],
  },
  {
    title: "Taxation and Regulatory Compliance",
    items: [
      "GST on Gold and Diamond Jewellery",
      "GST on Job Work",
      "Input Tax Credit",
      "E-way Bills and E-invoicing",
      "TDS Compliance",
      "Customs and Import/Export Compliance",
      "Export Refunds",
      "FEMA Compliance",
    ],
  },
  {
    title: "CFO and Business Advisory",
    items: [
      "Cash Flow Management",
      "Working Capital Management",
      "Gold Price Exposure: Accounting and MIS",
      "Financial MIS",
      "Budgeting",
      "Internal Controls",
      "Business Performance Monitoring",
      "ERP and Accounting System Improvements",
      "Business Expansion Advisory",
      "IPO and Listing Readiness",
    ],
  },
];

export const cfoServices = [
  {
    title: "Virtual CFO Services",
    body: "CFO functions on a monthly engagement.",
  },
  {
    title: "Financial Controller Services",
    body: "Book closing, reconciliations and accounting records.",
  },
  {
    title: "Monthly MIS",
    body: "Reports on sales, margins, inventory, receivables and cash.",
  },
  {
    title: "Cash Flow Forecasting",
    body: "Short-term and annual cash forecasts.",
  },
  {
    title: "Budgeting and Variance Analysis",
    body: "Annual budgets and monthly variance review.",
  },
  {
    title: "Internal Control Framework",
    body: "Documentation of internal controls, approvals and processes.",
  },
  {
    title: "Financial Process Automation",
    body: "Automation of accounting processes in ERP and accounting systems.",
  },
  {
    title: "Working Capital Management",
    body: "Review of inventory, receivable and payable cycles.",
  },
  {
    title: "Business Restructuring",
    body: "Entity, operational and financial restructuring, including tax implications.",
  },
  {
    title: "IPO Readiness and Corporate Governance",
    body: "Financial reporting, controls and governance for listing requirements.",
  },
];

export const expertise = [
  "Direct taxation and tax planning",
  "GST advisory and compliance",
  "Corporate and regulatory compliance",
  "FEMA and cross-border matters",
  "Financial management and CFO functions",
  "Costing and profitability analysis",
  "Internal controls and process improvement",
  "Working capital management",
  "Management reporting (MIS)",
];

export const enquiryServices = [
  "Direct Taxation",
  "GST Advisory and Compliance",
  "Other professional services",
  "Corporate Compliance",
  "FEMA and International Taxation",
  "Financial Advisory and Management Consultancy",
  "Gems & Jewellery Advisory",
  "Virtual CFO Services",
  "Other",
];
