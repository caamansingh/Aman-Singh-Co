export const firm = {
  name: "Aman Singh & Co",
  tagline: "Chartered Accountants",
  principal: "CA Aman Singh",
  principalTitle: "Chartered Accountant",
  icaiNo: "640579",
  /** ICAI Firm Registration No. Mandatory for a firm; shown once filled in. */
  frn: "163766W",
  // As per the ICAI firm card dated 11 Dec 2026; keep in step with ICAI records.
  address: "C 703, Rishabh Platinum, Sector 5, Padmavati Nagar, Virar, Maharashtra 401303",
  email: "caamansingh01@gmail.com",
  phone: "+91 90441 86357",
  /** WhatsApp number in international format without "+", e.g. "919800000000". Empty hides the button. */
  whatsapp: "",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gems-and-jewellery", label: "Gems & Jewellery" },
  { href: "/cfo-advisory", label: "CFO Advisory" },
  { href: "/calculators", label: "Calculators" },
];

export const resources = [
  { href: "/knowledge-centre", label: "Knowledge Centre", note: "Tax and regulatory library" },
  { href: "/regulatory-updates", label: "Regulatory Updates", note: "Notifications and circulars" },
  { href: "/insights", label: "Insights", note: "Articles from practice" },
  { href: "/compliance-calendar", label: "Compliance Calendar", note: "Statutory due dates" },
];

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
      "Planning, compliance and representation across the life-cycle of income-tax matters for companies, firms and individuals.",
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
      "GST registration, returns, reconciliations, refunds and litigation.",
    items: [
      "GST Registration",
      "GST Return Filing",
      "GST Reconciliation",
      "Input Tax Credit Advisory",
    ],
  },
  {
    id: "audit",
    title: "Audit and Assurance",
    summary:
      "Independent, risk-focused assurance that strengthens the reliability of financial information.",
    items: ["Statutory Audit", "Tax Audit", "Internal Audit", "Stock Audit"],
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
      "Gold Price Risk Management",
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

export const jewelleryWhy = [
  {
    title: "Profitability",
    body: "Product-wise cost sheets that carry actual metal loss, labour and stone cost reveal which designs and customers genuinely earn a margin.",
  },
  {
    title: "Transparency",
    body: "Fine-gold reconciliation across purchase, issue, WIP and dispatch gives promoters, auditors and lenders a defensible inventory position.",
  },
  {
    title: "Efficiency",
    body: "Process-wise loss tracking and shorter WIP cycles release working capital that is otherwise locked in metal on the shop floor.",
  },
  {
    title: "Control",
    body: "Segregation of duties, metal custody controls and periodic physical verification reduce the risk of leakages in a near-cash inventory.",
  },
];

export const cfoServices = [
  {
    title: "Virtual CFO Services",
    body: "CFO functions on a monthly engagement.",
  },
  {
    title: "Financial Controller Services",
    body: "Close process, reconciliations and statutory books maintained to a review-ready standard.",
  },
  {
    title: "Monthly MIS",
    body: "Concise dashboards on sales, margins, inventory, receivables and cash - delivered on a fixed calendar.",
  },
  {
    title: "Cash Flow Forecasting",
    body: "Rolling 13-week and annual cash forecasts linked to production and collection cycles.",
  },
  {
    title: "Budgeting and Variance Analysis",
    body: "Annual operating plans with monthly variance reviews and accountable owners.",
  },
  {
    title: "Internal Control Framework",
    body: "Risk-control matrices, approval hierarchies and process documentation.",
  },
  {
    title: "Financial Process Automation",
    body: "Better use of ERP and accounting systems to reduce manual effort and errors.",
  },
  {
    title: "Working Capital Optimisation",
    body: "Inventory, receivable and payable cycles measured, benchmarked and tightened.",
  },
  {
    title: "Business Restructuring",
    body: "Entity, operational and financial restructuring evaluated on tax and commercial merit.",
  },
  {
    title: "IPO Readiness and Corporate Governance",
    body: "Financial reporting, controls and governance structures aligned to listing requirements.",
  },
];

export const expertise = [
  "Direct taxation and tax planning",
  "GST advisory and compliance",
  "Audit and assurance",
  "Corporate and regulatory compliance",
  "FEMA and cross-border matters",
  "Financial management and CFO functions",
  "Costing and profitability analysis",
  "Internal controls and process improvement",
  "Working capital management",
  "Management reporting (MIS)",
];

export const principles = [
  {
    title: "Practical over theoretical",
    body: "Advice is framed around how a business actually operates - its production cycle, cash cycle and people - not only around what the statute permits.",
  },
  {
    title: "Accuracy and traceability",
    body: "Every statutory position is anchored to the provision, notification or circular it relies on, so that it can be verified independently.",
  },
  {
    title: "Confidentiality",
    body: "Client information is handled with discretion and shared only to the extent necessary for the engagement.",
  },
  {
    title: "Independence and ethics",
    body: "The practice operates within the Code of Ethics and the professional standards prescribed by the Institute of Chartered Accountants of India.",
  },
];

export const approach = [
  {
    title: "Understand",
    body: "Study the business model, processes, records and the specific question to be solved.",
  },
  {
    title: "Analyse",
    body: "Identify statutory requirements, risks and financial levers, with quantified options.",
  },
  {
    title: "Advise",
    body: "Recommend a clear course of action with the reasoning and supporting references.",
  },
  {
    title: "Implement & review",
    body: "Support execution, compliance filings and periodic review of outcomes.",
  },
];

export const enquiryServices = [
  "Direct Taxation",
  "GST Advisory and Compliance",
  "Audit and Assurance",
  "Corporate Compliance",
  "FEMA and International Taxation",
  "Financial Advisory and Management Consultancy",
  "Gems & Jewellery Advisory",
  "Virtual CFO Services",
  "Other",
];
