import { taxConfig, getRateForCategory } from "./config";

// --- Base Stats (aligned with $110,000 revenue context) ---
export const grossRevenue = 110000;
export const netProfitPreTax = 68480;
export const refundsValue = 1450;

// Sales Tax (VAT) Calculation
// To be realistic, we assume the $110,000 revenue is EXCLUSIVE of tax for easier modeling.
// Let's say 85% of sales are Standard Rate (13%), 10% are Reduced Rate (5%), and 5% are Zero Rate (0%).
export const taxableStandardSales = grossRevenue * 0.85; // 93,500
export const taxableReducedSales = grossRevenue * 0.10;  // 11,000
export const zeroRatedSales = grossRevenue * 0.05;       // 5,500

export const taxCollectedStandard = taxableStandardSales * (taxConfig.salesTax.standardRate / 100); // 12,155
export const taxCollectedReduced = taxableReducedSales * (taxConfig.salesTax.reducedRate / 100);    // 550
export const totalTaxCollected = taxCollectedStandard + taxCollectedReduced; // 12,705

export const effectiveTaxRate = (totalTaxCollected / grossRevenue) * 100; // ~11.55%

// Outstanding Liability
export const totalTaxRemitted = 9500; // We've paid some, but owe the rest
export const outstandingTaxLiability = totalTaxCollected - totalTaxRemitted; // 3,205

// Income Tax Provision
export const incomeTaxProvision = netProfitPreTax * (taxConfig.businessTax.corporateIncomeRate / 100); // 17,120
export const afterTaxNetProfit = netProfitPreTax - incomeTaxProvision; // 51,360

// --- WIDGET 1: KPI Data ---
export const taxKpiData = [
    { title: "Tax Collected (VAT)", value: `$${totalTaxCollected.toLocaleString()}`, change: 12.4, isGood: false, sparkline: [11000, 11200, 11500, 12000, 11800, 12500, totalTaxCollected] },
    { title: "Taxable Sales", value: `$${(taxableStandardSales + taxableReducedSales).toLocaleString()}`, change: 8.5, isGood: true, sparkline: [90000, 92000, 94000, 93000, 98000, 101000, (taxableStandardSales + taxableReducedSales)] },
    { title: "Exempt / Zero-rated", value: `$${zeroRatedSales.toLocaleString()}`, change: 2.1, isGood: true, sparkline: [4000, 4500, 4800, 5000, 5200, 5400, zeroRatedSales] },
    { title: "Effective Tax Rate", value: `${effectiveTaxRate.toFixed(1)}%`, change: 0.1, isGood: false, sparkline: [11.3, 11.4, 11.4, 11.5, 11.5, 11.6, effectiveTaxRate] },
    { title: "Outstanding Liability", value: `$${outstandingTaxLiability.toLocaleString()}`, change: -5.2, isGood: true, sparkline: [4000, 3800, 4200, 3500, 3700, 3400, outstandingTaxLiability] },
];

// --- WIDGET 2: Tax Collected vs Remitted ---
export const collectedRemittedTrend = [
    { month: "Sep", collected: 11000, remitted: 10000, outstanding: 1000 },
    { month: "Oct", collected: 11200, remitted: 11000, outstanding: 1200 },
    { month: "Nov", collected: 11500, remitted: 11500, outstanding: 1200 },
    { month: "Dec", collected: 12000, remitted: 10000, outstanding: 3200 },
    { month: "Jan", collected: 11800, remitted: 12500, outstanding: 2500 },
    { month: "Feb", collected: totalTaxCollected, remitted: totalTaxRemitted, outstanding: outstandingTaxLiability },
];

// --- WIDGET 3: Taxable vs Exempt Split ---
export const salesSplitData = [
    { name: "Standard Rate", value: taxableStandardSales, fill: "#3b82f6" },
    { name: "Reduced Rate", value: taxableReducedSales, fill: "#8b5cf6" },
    { name: "Zero Rate / Exempt", value: zeroRatedSales, fill: "#cbd5e1" },
];

// --- WIDGET 4: Tax by Category ---
export const taxByCategoryData = [
    { category: "Coffee", base: 60000, tax: 60000 * 0.13, rate: 13, fill: "#3b82f6" },
    { category: "Food", base: 25000, tax: 25000 * 0.05, rate: 5, fill: "#f59e0b" },
    { category: "Retail", base: 10000, tax: 10000 * 0.13, rate: 13, fill: "#ec4899" },
    { category: "Beverages", base: 9500, tax: 9500 * 0.13, rate: 13, fill: "#10b981" },
    { category: "Bakery", base: 5500, tax: 5500 * 0.05, rate: 5, fill: "#8b5cf6" },
];

// --- WIDGET 5: Tax Rate Breakdown ---
export const taxRateBreakdownData = [
    { tier: "Standard Rate (13%)", base: taxableStandardSales, tax: taxCollectedStandard, pctOfTotal: (taxCollectedStandard / totalTaxCollected) * 100 },
    { tier: "Reduced Rate (5%)", base: taxableReducedSales, tax: taxCollectedReduced, pctOfTotal: (taxCollectedReduced / totalTaxCollected) * 100 },
    { tier: "Zero Rate / Exempt (0%)", base: zeroRatedSales, tax: 0, pctOfTotal: 0 },
];

// --- WIDGET 7: Filing Calendar ---
export const filingCalendarData = [
    { period: "January 2026", dueDate: "Feb 15, 2026", status: "Filed", type: "Sales Tax", amount: 11800 },
    { period: "February 2026", dueDate: "Mar 15, 2026", status: "Pending", type: "Sales Tax", amount: totalTaxCollected },
    { period: "Q1 2026 Estimated", dueDate: "Apr 15, 2026", status: "Pending", type: "Income Tax", amount: 4280 },
];

// --- WIDGET 8: Tax on Refunds ---
export const taxOnRefundsData = {
    refundCount: 32,
    refundValue: refundsValue, // 1450
    // If refunds are proportional:
    taxReversed: refundsValue * (effectiveTaxRate / 100) // ~167.5
};

// --- WIDGET 10: Estimated Payments ---
export const estimatedPaymentsData = [
    { quarter: "Q1", dueDate: "Apr 15", status: "Pending", expected: 4280, paid: 0 },
    { quarter: "Q2", dueDate: "Jun 15", status: "Scheduled", expected: 4280, paid: 0 },
    { quarter: "Q3", dueDate: "Sep 15", status: "Scheduled", expected: 4280, paid: 0 },
    { quarter: "Q4", dueDate: "Jan 15", status: "Scheduled", expected: 4280, paid: 0 },
];

// --- WIDGET 12: Tax Audit Table ---
export const auditTableData = [
    { id: "TX-2026-02", period: "Feb 2026", base: 110000, rateStr: "Mixed", collected: 12705, remitted: 9500, balance: 3205, status: "Pending" },
    { id: "TX-2026-01", period: "Jan 2026", base: 105000, rateStr: "Mixed", collected: 11800, remitted: 12500, balance: -700, status: "Filed" },
    { id: "TX-2025-12", period: "Dec 2025", base: 108000, rateStr: "Mixed", collected: 12000, remitted: 10000, balance: 2000, status: "Filed" },
    { id: "TX-2025-11", period: "Nov 2025", base: 102000, rateStr: "Mixed", collected: 11500, remitted: 11500, balance: 0, status: "Filed" },
    { id: "TX-2025-10", period: "Oct 2025", base: 98000, rateStr: "Mixed", collected: 11200, remitted: 11000, balance: 200, status: "Filed" },
    { id: "TX-2025-09", period: "Sep 2025", base: 95000, rateStr: "Mixed", collected: 11000, remitted: 10000, balance: 1000, status: "Filed" },
];
