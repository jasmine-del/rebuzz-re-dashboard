import { taxConfig } from "./config";

// --- Base Stats for Nepal (Values in NPR / Rs) ---
export const grossRevenue = 1500000;
export const netProfitPreTax = 400000;
export const refundsValue = 15000;

// Sales Tax (VAT) Calculation
// No 5% tier in Nepal. 13% standard, 0% exempt.
export const taxableStandardSales = 1200000; // 13%
export const zeroRatedSales = 300000;        // 0% / Exempt

export const taxCollectedStandard = taxableStandardSales * 0.13; // 156,000
export const totalTaxCollected = taxCollectedStandard; // 156,000

// Input VAT & Refunds for Settlement Band
export const inputVat = 54600; 
export const vatRefunds = 1950;
// Claimed input VAT vs total eligible
export const totalEligibleInputVat = 62400; // What could have been claimed
export const unclaimedInputVat = totalEligibleInputVat - inputVat; // 7,800 unclaimed
// Collected − Input VAT − Refund = Net VAT payable Rs 99,400
export const netVatPayable = totalTaxCollected - inputVat - vatRefunds; // 156,000 - 54,600 - 1,950 = 99,450

export const outstandingTaxLiability = netVatPayable;
export const totalTaxRemitted = 0;

export const effectiveTaxRate = (totalTaxCollected / grossRevenue) * 100; // 10.4%

// Income Tax Provision
export const corporateIncomeRate = 25; // 25% for companies in Nepal
export const incomeTaxProvision = netProfitPreTax * (corporateIncomeRate / 100); // 100,000
export const afterTaxNetProfit = netProfitPreTax - incomeTaxProvision; // 300,000
export const monthlyIncomeTaxProvision = incomeTaxProvision / 12; // ~8,333

// TDS Receivable (TDS deducted by clients on payments TO the business)
export const tdsReceivableData = {
    totalReceivable: 28500,
    claimedThisYear: 18000,
    pendingClaim: 10500,
    entries: [
        { source: "Client A - Service Fee", amount: 12000, tdsRate: 15, deductedOn: "Magh 2082", status: "Claimable" },
        { source: "Client B - Consulting", amount: 9500, tdsRate: 15, deductedOn: "Poush 2082", status: "Claimed" },
        { source: "Client C - Rental Income", amount: 7000, tdsRate: 10, deductedOn: "Mangsir 2082", status: "Claimable" },
    ]
};

// Exempt Purchase Impact
export const exemptPurchaseData = {
    totalPurchases: 480000,
    exemptPurchases: 120000, // purchases that don't attract input VAT credit
    taxablePurchases: 360000,
    inputVatLost: 0, // Exempt purchases mean no input VAT to claim
    note: "Exempt purchases cannot generate input VAT credits. Rs 120,000 in exempt items reduces your potential VAT recovery."
};

export const effectiveInputVatRate = (inputVat / taxableStandardSales) * 100; // ~4.55%

// --- LAST MONTH DATA (for comparison) ---
export const lastMonthData = {
    grossRevenue: 1350000,
    taxableStandardSales: 1080000,
    totalTaxCollected: 1080000 * 0.13, // 140,400
    inputVat: 49200,
    vatRefunds: 1755,
    netVatPayable: 1080000 * 0.13 - 49200 - 1755, // 89,445
    netProfitPreTax: 355000,
    incomeTaxProvision: 355000 * 0.25, // 88,750
};

export const thisMonthVsLastMonth = {
    revenueChange: grossRevenue - lastMonthData.grossRevenue, // +150,000
    revenueChangePct: ((grossRevenue - lastMonthData.grossRevenue) / lastMonthData.grossRevenue) * 100,
    vatBillChange: netVatPayable - lastMonthData.netVatPayable, // +10,005
    vatBillChangePct: ((netVatPayable - lastMonthData.netVatPayable) / lastMonthData.netVatPayable) * 100,
    incomeTaxChange: incomeTaxProvision - lastMonthData.incomeTaxProvision,
    incomeTaxChangePct: ((incomeTaxProvision - lastMonthData.incomeTaxProvision) / lastMonthData.incomeTaxProvision) * 100,
    reason: "Higher sales this month (Rs +150k) drove more taxable transactions at 13% VAT, raising your output VAT. Your input VAT rose slightly but not proportionally, widening the net payable gap."
};

// --- WIDGET 1: KPI Data ---
export const taxKpiData = [
    { title: "Total Sales", value: `Rs ${grossRevenue.toLocaleString()}`, change: 12.4, isGood: true, sparkline: [1300000, 1320000, 1400000, 1350000, 1450000, 1480000, grossRevenue], explainer: "Total revenue this month before any deductions. Higher sales means more VAT to collect and remit." },
    { title: "Output VAT Collected", value: `Rs ${totalTaxCollected.toLocaleString()}`, change: 8.5, isGood: false, sparkline: [140000, 145000, 150000, 155000, 148000, 156000, totalTaxCollected], explainer: "VAT you charged customers at 13%. This money belongs to IRD — you're holding it on their behalf." },
    { title: "Input VAT Claimed", value: `Rs ${inputVat.toLocaleString()}`, change: 2.1, isGood: true, sparkline: [50000, 50000, 50000, 53000, 50000, 54600, inputVat], explainer: "VAT you paid on purchases (supplies, rent, etc.). This offsets what you owe — the higher, the better." },
    { title: "Net VAT Payable", value: `Rs ${netVatPayable.toLocaleString()}`, change: 11.2, isGood: false, sparkline: [80000, 85000, 90000, 92000, 88000, 99450, netVatPayable], explainer: "What you actually owe IRD = Output VAT − Input VAT − Refunds. This is your real tax bill." },
];

// --- WIDGET 2: VAT Collected vs Paid (6-month bar chart) ---
export const collectedRemittedTrend = [
    { month: "Bhadra", collected: 140000, remitted: 90000 },
    { month: "Ashoj", collected: 145000, remitted: 95000 },
    { month: "Kartik", collected: 150000, remitted: 100000 },
    { month: "Mangsir", collected: 155000, remitted: 102000 },
    { month: "Poush", collected: 148000, remitted: 98000 },
    { month: "Magh", collected: totalTaxCollected, remitted: netVatPayable },
];

// --- WIDGET 3: Taxable vs Exempt Split ---
export const salesSplitData = [
    { name: "Taxable (13%)", value: taxableStandardSales, fill: "#6366f1" },
    { name: "Exempt / Zero Rate", value: zeroRatedSales, fill: "#e2e8f0" },
];

// --- WIDGET 4: VAT Collected by Category ---
export const taxByCategoryData = [
    { category: "Coffee", base: 600000, tax: 600000 * 0.13, rate: 13, fill: "#6366f1" },
    { category: "Food", base: 400000, tax: 400000 * 0.13, rate: 13, fill: "#f59e0b" },
    { category: "Retail", base: 200000, tax: 200000 * 0.13, rate: 13, fill: "#ec4899" },
    { category: "Beverages", base: 0, tax: 0, rate: 13, fill: "#10b981" },
    { category: "Bakery", base: 300000, tax: 0, rate: 0, fill: "#cbd5e1" }, // Bakery exempt in this mock
];

// --- WIDGET 5: Tax Rate Breakdown Table ---
export const taxRateBreakdownData = [
    { tier: "Standard Rate (13%)", base: taxableStandardSales, tax: taxCollectedStandard, pctOfTotal: 100 },
    { tier: "Exempt / Zero Rate (0%)", base: zeroRatedSales, tax: 0, pctOfTotal: 0 },
];

// --- WIDGET 6: VAT-20 Return Summary ---
export const vat20Summary = {
    taxableSales: taxableStandardSales,
    exemptSales: zeroRatedSales,
    totalSales: grossRevenue,
    outputVat: taxCollectedStandard,
    inputVat: inputVat,
    vatRefunds: vatRefunds,
    netPayable: netVatPayable
};

// --- WIDGET 7: Filing Calendar ---
export const filingCalendarData = [
    { period: "Poush 2082", dueDate: "25 Magh 2082", status: "Filed", type: "VAT Return", amount: 98000 },
    { period: "Magh 2082", dueDate: "25 Falgun 2082", status: "Pending", type: "VAT Return", amount: netVatPayable, isOverdue: false },
    { period: "Chaitra Installment", dueDate: "End of Chaitra 2082", status: "Pending", type: "Advance Income Tax", amount: 40000, isOverdue: false },
];

// --- WIDGET 8: Rent TDS Tracker (TDS you PAY on rent) ---
export const tdsTrackerData = {
    rentAmount: 150000,
    tdsRate: 10, // 10% rent TDS in Nepal
    tdsAmount: 15000,
    dueDate: "25 Falgun 2082",
    status: "Pending"
};

// --- WIDGET 9: Tax on Refunds ---
export const taxOnRefundsData = {
    refundCount: 32,
    refundValue: refundsValue, // 15000
    taxReversed: refundsValue * 0.13 // 1950 (13% VAT reversed)
};

// --- WIDGET 10: Advance Installments ---
export const estimatedPaymentsData = [
    { quarter: "Poush End", dueDate: "End of Poush", status: "Paid", expected: 40000, paid: 40000, percent: 40 },
    { quarter: "Chaitra End", dueDate: "End of Chaitra", status: "Pending", expected: 30000, paid: 0, percent: 70 },
    { quarter: "Ashad End", dueDate: "End of Ashad", status: "Scheduled", expected: 30000, paid: 0, percent: 100 },
];

// --- WIDGET 11: Tax Audit Table ---
export const auditTableData = [
    { id: "TX-2082-Magh", period: "Magh 2082", base: grossRevenue, rateStr: "13%", collected: totalTaxCollected, inputVat: inputVat, remitted: 0, balance: netVatPayable, status: "Pending" },
    { id: "TX-2082-Poush", period: "Poush 2082", base: 1480000, rateStr: "13%", collected: 148000, inputVat: 50000, remitted: 98000, balance: 0, status: "Filed" },
    { id: "TX-2082-Mangsir", period: "Mangsir 2082", base: 1550000, rateStr: "13%", collected: 155000, inputVat: 53000, remitted: 102000, balance: 0, status: "Filed" },
    { id: "TX-2082-Kartik", period: "Kartik 2082", base: 1500000, rateStr: "13%", collected: 150000, inputVat: 50000, remitted: 100000, balance: 0, status: "Filed" },
    { id: "TX-2082-Ashoj", period: "Ashoj 2082", base: 1450000, rateStr: "13%", collected: 145000, inputVat: 50000, remitted: 95000, balance: 0, status: "Filed" },
    { id: "TX-2082-Bhadra", period: "Bhadra 2082", base: 1400000, rateStr: "13%", collected: 140000, inputVat: 50000, remitted: 90000, balance: 0, status: "Filed" },
];

// --- WIDGET 12: Overall Tax Burden ---
export const overallTaxBurdenData = [
  { name: 'Net VAT Payable', value: netVatPayable, fill: '#6366f1' },
  { name: 'Income Tax (Monthly)', value: monthlyIncomeTaxProvision, fill: '#ef4444' },
  { name: 'TDS on Rent', value: tdsTrackerData.tdsAmount, fill: '#f59e0b' },
  { name: 'Net Profit (After Tax)', value: afterTaxNetProfit / 12, fill: '#10b981' }
];

// --- WIDGET 13: Monthly Tax Trend (6 months) ---
export const monthlyTaxTrend = [
    { month: "Bhadra", outputVat: 140000, inputVat: 50000, netVat: 90000, incomeTax: 7500, totalBurden: 97500 },
    { month: "Ashoj",  outputVat: 145000, inputVat: 50000, netVat: 95000, incomeTax: 7700, totalBurden: 102700 },
    { month: "Kartik", outputVat: 150000, inputVat: 50000, netVat: 100000, incomeTax: 7900, totalBurden: 107900 },
    { month: "Mangsir",outputVat: 155000, inputVat: 53000, netVat: 102000, incomeTax: 8100, totalBurden: 110100 },
    { month: "Poush",  outputVat: 148000, inputVat: 50000, netVat: 98000, incomeTax: 7400, totalBurden: 105400 },
    { month: "Magh",   outputVat: totalTaxCollected, inputVat: inputVat, netVat: netVatPayable, incomeTax: Math.round(monthlyIncomeTaxProvision), totalBurden: Math.round(netVatPayable + monthlyIncomeTaxProvision) },
];

// --- WIDGET 14: Input vs Output VAT Trend ---
export const vatTrendData = [
    { month: "Bhadra", outputVat: 140000, inputVat: 50000, netPayable: 90000 },
    { month: "Ashoj",  outputVat: 145000, inputVat: 50000, netPayable: 95000 },
    { month: "Kartik", outputVat: 150000, inputVat: 50000, netPayable: 100000 },
    { month: "Mangsir",outputVat: 155000, inputVat: 53000, netPayable: 102000 },
    { month: "Poush",  outputVat: 148000, inputVat: 50000, netPayable: 98000 },
    { month: "Magh",   outputVat: totalTaxCollected, inputVat: inputVat, netPayable: netVatPayable },
];
