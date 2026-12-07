import type { ComponentType } from "react";
import AdvanceTax from "./AdvanceTax";
import BreakEven from "./BreakEven";
import BusinessTax from "./BusinessTax";
import Cagr from "./Cagr";
import CapitalGains from "./CapitalGains";
import Deductions from "./Deductions";
import DiamondCost from "./DiamondCost";
import Emi from "./Emi";
import FineGold from "./FineGold";
import GoldLoss from "./GoldLoss";
import GoldRateLabour from "./GoldRateLabour";
import GoldReconciliation from "./GoldReconciliation";
import GoldWastage from "./GoldWastage";
import GrossProfit from "./GrossProfit";
import GstAmount from "./GstAmount";
import GstComposition from "./GstComposition";
import GstInclusive from "./GstInclusive";
import GstInterest from "./GstInterest";
import GstLateFee from "./GstLateFee";
import GstRcm from "./GstRcm";
import HouseProperty from "./HouseProperty";
import Hra from "./Hra";
import IncomeTax from "./IncomeTax";
import Interest234 from "./Interest234";
import InventoryTurnover from "./InventoryTurnover";
import ItcReconciliation from "./ItcReconciliation";
import JewelleryCost from "./JewelleryCost";
import LoanInterest from "./LoanInterest";
import NetProfit from "./NetProfit";
import ProductGp from "./ProductGp";
import RegimeComparison from "./RegimeComparison";
import Roi from "./Roi";
import SalaryTax from "./SalaryTax";
import TaxLiability from "./TaxLiability";
import Tds from "./Tds";
import WorkingCapital from "./WorkingCapital";

/** Slug (see src/lib/calculators.ts) to component. */
export const calculatorComponents: Record<string, ComponentType> = {
  "income-tax": IncomeTax,
  "regime-comparison": RegimeComparison,
  "salary-tax": SalaryTax,
  "business-tax": BusinessTax,
  "capital-gains": CapitalGains,
  "house-property": HouseProperty,
  "advance-tax": AdvanceTax,
  tds: Tds,
  hra: Hra,
  deductions: Deductions,
  "tax-liability": TaxLiability,
  "interest-234": Interest234,
  "gst-amount": GstAmount,
  "gst-inclusive": GstInclusive,
  "gst-rcm": GstRcm,
  "itc-reconciliation": ItcReconciliation,
  "gst-interest": GstInterest,
  "gst-late-fee": GstLateFee,
  "gst-composition": GstComposition,
  "gross-profit": GrossProfit,
  "net-profit": NetProfit,
  "break-even": BreakEven,
  "working-capital": WorkingCapital,
  emi: Emi,
  "loan-interest": LoanInterest,
  cagr: Cagr,
  "inventory-turnover": InventoryTurnover,
  roi: Roi,
  "jewellery-cost": JewelleryCost,
  "gold-wastage": GoldWastage,
  "gold-loss": GoldLoss,
  "fine-gold": FineGold,
  "gold-rate-labour": GoldRateLabour,
  "diamond-cost": DiamondCost,
  "product-gp": ProductGp,
  "gold-reconciliation": GoldReconciliation,
};
