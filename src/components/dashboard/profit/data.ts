export interface BaseStats {
    grossRevenue: number;
    netProfit: number;
    avgMargin: number;
    totalRefunds: number;
}

export const profitBaseStats: BaseStats = {
    grossRevenue: 110000,
    netProfit: 68480,
    avgMargin: 60,
    totalRefunds: 1450,
};

export interface KPIData {
    title: string;
    value: string;
    change: number; // percentage change MoM
    isPositiveIndicator: boolean;
    sparkline: number[];
}

export const kpiData: KPIData[] = [
    {
        title: "Gross Revenue",
        value: `$${profitBaseStats.grossRevenue.toLocaleString()}`,
        change: 8.4,
        isPositiveIndicator: true,
        sparkline: [95000, 98000, 102000, 99000, 105000, 108000, 110000],
    },
    {
        title: "Net Profit",
        value: `$${profitBaseStats.netProfit.toLocaleString()}`,
        change: 12.1,
        isPositiveIndicator: true,
        sparkline: [58000, 60000, 62000, 61000, 65000, 67000, 68480],
    },
    {
        title: "Avg Margin",
        value: `${profitBaseStats.avgMargin}%`,
        change: 2.5,
        isPositiveIndicator: true,
        sparkline: [55, 56, 58, 57, 59, 59.5, 60],
    },
    {
        title: "Total Refunds",
        value: `$${profitBaseStats.totalRefunds.toLocaleString()}`,
        change: -15.4,
        isPositiveIndicator: false, // Drop in refunds is good, but the value itself going down should probably be styled green
        sparkline: [1800, 1750, 1900, 1600, 1550, 1500, 1450],
    },
];

export interface WaterfallStep {
    name: string;
    value: number;
    isTotal: boolean;
    fill?: string;
}

export const waterfallData: WaterfallStep[] = [
    { name: "Gross Rev", value: 110000, isTotal: true },
    { name: "COGS", value: -22000, isTotal: false },
    { name: "Labor", value: -11000, isTotal: false },
    { name: "Rent", value: -3000, isTotal: false },
    { name: "Utilities", value: -1500, isTotal: false },
    { name: "Marketing", value: -2000, isTotal: false },
    { name: "Supplies", value: -570, isTotal: false },
    { name: "Maintenance", value: -500, isTotal: false },
    { name: "Refunds", value: -950, isTotal: false },
    { name: "Net Profit", value: 68480, isTotal: true },
];

export interface MenuItem {
    id: string;
    name: string;
    category: string;
    unitsSold: number; // Popularity (X-axis)
    margin: number;    // Profitability (Y-axis)
    profit: number;    // Bubble size
}

export const menuItemsData: MenuItem[] = [
    { id: "1", name: "Classic Latte", category: "Coffee", unitsSold: 850, margin: 3.5, profit: 2975 },
    { id: "2", name: "Iced Macchiato", category: "Coffee", unitsSold: 720, margin: 4.2, profit: 3024 },
    { id: "3", name: "Espresso", category: "Coffee", unitsSold: 300, margin: 2.8, profit: 840 },
    { id: "4", name: "Avocado Toast", category: "Food", unitsSold: 450, margin: 5.5, profit: 2475 },
    { id: "5", name: "Croissant", category: "Bakery", unitsSold: 600, margin: 1.5, profit: 900 },
    { id: "6", name: "Matcha Latte", category: "Tea", unitsSold: 150, margin: 4.8, profit: 720 },
    { id: "7", name: "Blueberry Muffin", category: "Bakery", unitsSold: 550, margin: 2.0, profit: 1100 },
    { id: "8", name: "Breakfast Sandwich", category: "Food", unitsSold: 400, margin: 6.0, profit: 2400 },
    { id: "9", name: "Cold Brew", category: "Coffee", unitsSold: 500, margin: 4.5, profit: 2250 },
    { id: "10", name: "Herbal Tea", category: "Tea", unitsSold: 120, margin: 3.0, profit: 360 },
];

export interface MarginTrendData {
    month: string;
    profit: number;
    margin: number;
    isForecast: boolean;
    marginTarget: number;
    forecastMarginMin?: number;
    forecastMarginMax?: number;
}

export const marginTrendData: MarginTrendData[] = [
    { month: "Sep", profit: 58000, margin: 55, isForecast: false, marginTarget: 62 },
    { month: "Oct", profit: 60000, margin: 56, isForecast: false, marginTarget: 62 },
    { month: "Nov", profit: 62000, margin: 58, isForecast: false, marginTarget: 62 },
    { month: "Dec", profit: 61000, margin: 57, isForecast: false, marginTarget: 62 },
    { month: "Jan", profit: 65000, margin: 59, isForecast: false, marginTarget: 62 },
    { month: "Feb", profit: 68480, margin: 60, isForecast: false, marginTarget: 62 },
    { month: "Mar", profit: 71000, margin: 61, isForecast: true, marginTarget: 62, forecastMarginMin: 59, forecastMarginMax: 63 },
    { month: "Apr", profit: 73000, margin: 62, isForecast: true, marginTarget: 62, forecastMarginMin: 60, forecastMarginMax: 64 },
    { month: "May", profit: 75000, margin: 62.5, isForecast: true, marginTarget: 62, forecastMarginMin: 60, forecastMarginMax: 65 },
];

export interface HeatmapSlot {
    day: string;
    time: string;
    profit: number;
}

export const heatmapDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const heatmapTimes = ["7a", "9a", "11a", "1p", "3p", "5p", "7p"];

export const generateHeatmapData = (): HeatmapSlot[] => {
    const data: HeatmapSlot[] = [];
    heatmapDays.forEach((day, dIdx) => {
        heatmapTimes.forEach((time, tIdx) => {
            // Weekend mornings & weekday mid-mornings are higher profit
            let baseProfit = 100 + Math.random() * 50;
            if (dIdx >= 5 && tIdx >= 1 && tIdx <= 3) baseProfit += 100; // Weekend rush
            if (dIdx < 5 && tIdx === 1) baseProfit += 80; // Weekday 9a rush
            data.push({
                day,
                time,
                profit: Math.round(baseProfit),
            });
        });
    });
    return data;
};
export const heatmapData = generateHeatmapData();

export interface BudgetGauge {
    category: string;
    used: number;
    budget: number;
    fill: string;
}

export const budgetGaugesData: BudgetGauge[] = [
    { category: "COGS", used: 22000, budget: 24000, fill: "#10b981" },
    { category: "Labor", used: 11000, budget: 11500, fill: "#f59e0b" }, // ~95%
    { category: "Marketing", used: 2000, budget: 1500, fill: "#ef4444" }, // Over budget
    { category: "Utilities", used: 1500, budget: 1600, fill: "#f59e0b" }, // ~93%
    { category: "Supplies", used: 570, budget: 800, fill: "#10b981" },
];

export interface RefundReason {
    reason: string;
    count: number;
    value: number;
    color: string;
}

export const refundData: RefundReason[] = [
    { reason: "Wrong Order", count: 12, value: 540, color: "#f87171" },
    { reason: "Quality Issue", count: 8, value: 360, color: "#fb923c" },
    { reason: "Out of Stock", count: 5, value: 250, color: "#fbbf24" },
    { reason: "Changed Mind", count: 3, value: 150, color: "#a3e635" },
    { reason: "Other", count: 4, value: 150, color: "#94a3b8" },
];

export interface VarianceStep {
    name: string;
    value: number;
    isTotal: boolean;
}

export const varianceData: VarianceStep[] = [
    { name: "Last Month Net", value: 65000, isTotal: true },
    { name: "Volume", value: 4500, isTotal: false },
    { name: "Price/Mix", value: 1200, isTotal: false },
    { name: "COGS", value: -1500, isTotal: false },
    { name: "Labor", value: -800, isTotal: false },
    { name: "Other", value: 80, isTotal: false },
    { name: "This Month Net", value: 68480, isTotal: true },
];

export interface PrimeCostData {
    month: string;
    primeCostPct: number;
    revenue: number;
    cogs: number;
    labor: number;
}

export const primeCostData: PrimeCostData[] = [
    { month: "Sep", primeCostPct: 66.5, revenue: 95000, cogs: 38000, labor: 25175 },
    { month: "Oct", primeCostPct: 65.2, revenue: 98000, cogs: 39000, labor: 24896 },
    { month: "Nov", primeCostPct: 63.8, revenue: 102000, cogs: 39500, labor: 25576 },
    { month: "Dec", primeCostPct: 64.0, revenue: 99000, cogs: 38500, labor: 24860 },
    { month: "Jan", primeCostPct: 62.5, revenue: 105000, cogs: 40000, labor: 25625 },
    { month: "Feb", primeCostPct: 60.5, revenue: 110000, cogs: 41000, labor: 25550 },
];

export interface UnitEconomics {
    avgProfitPerTx: number;
    avgBasketSize: number;
    avgCostPerItem: number;
    grossProfitPerLaborHr: number;
}

export const unitEconomicsData: UnitEconomics = {
    avgProfitPerTx: 14.50,
    avgBasketSize: 2.8,
    avgCostPerItem: 1.85,
    grossProfitPerLaborHr: 48.50,
};

// Simplified Sankey data structure
export const sankeyData = {
    nodes: [
        { name: "Gross Revenue" }, // 0
        { name: "COGS" },          // 1
        { name: "Labor" },         // 2
        { name: "Rent" },          // 3
        { name: "Utilities" },     // 4
        { name: "Marketing" },     // 5
        { name: "Supplies" },      // 6
        { name: "Maintenance" },   // 7
        { name: "Refunds" },       // 8
        { name: "Net Profit" },    // 9
    ],
    links: [
        { source: 0, target: 1, value: 22000 },
        { source: 0, target: 2, value: 11000 },
        { source: 0, target: 3, value: 3000 },
        { source: 0, target: 4, value: 1500 },
        { source: 0, target: 5, value: 2000 },
        { source: 0, target: 6, value: 570 },
        { source: 0, target: 7, value: 500 },
        { source: 0, target: 8, value: 950 },
        { source: 0, target: 9, value: 68480 },
    ]
};
