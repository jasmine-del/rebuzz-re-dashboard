// ─── Overview ───────────────────────────────────────────────────────────────
export const overviewData = {
    totalSales: 124500,
    totalOrders: 1420,
    totalProductsSold: 5630,
    totalProfit: 42300,
    topSellingProduct: "Classic Latte",
    peakHour: "10:00 AM – 11:00 AM",
    bestDay: "Saturday",
    salesTrend: [
        { name: "Mon", sales: 14200 },
        { name: "Tue", sales: 13100 },
        { name: "Wed", sales: 15800 },
        { name: "Thu", sales: 12700 },
        { name: "Fri", sales: 17200 },
        { name: "Sat", sales: 21300 },
        { name: "Sun", sales: 18400 },
    ],
    hourlySales: [
        { hour: "7am", sales: 520 },
        { hour: "8am", sales: 880 },
        { hour: "9am", sales: 1420 },
        { hour: "10am", sales: 2380 },
        { hour: "11am", sales: 1950 },
        { hour: "12pm", sales: 1600 },
        { hour: "1pm", sales: 1380 },
        { hour: "2pm", sales: 980 },
        { hour: "3pm", sales: 870 },
        { hour: "4pm", sales: 1020 },
        { hour: "5pm", sales: 1540 },
        { hour: "6pm", sales: 2100 },
        { hour: "7pm", sales: 1720 },
        { hour: "8pm", sales: 940 },
    ],
    salesByLocation: [
        { name: "Downtown", value: 45 },
        { name: "Westside", value: 25 },
        { name: "Suburbs", value: 30 },
    ],
    top3Today: [
        { rank: 1, name: "Classic Latte", sold: 148, revenue: 740 },
        { rank: 2, name: "Iced Caramel Macchiato", sold: 112, revenue: 672 },
        { rank: 3, name: "Avocado Toast", sold: 87, revenue: 696 },
    ],
    recentTransactions: [
        { id: "ORD-4821", customer: "Alex Johnson", items: 3, amount: 28.5, time: "2 min ago", status: "completed" },
        { id: "ORD-4820", customer: "Sarah Miller", items: 1, amount: 6.0, time: "8 min ago", status: "completed" },
        { id: "ORD-4819", customer: "Walk-in", items: 5, amount: 42.0, time: "14 min ago", status: "completed" },
        { id: "ORD-4818", customer: "Michael Chen", items: 2, amount: 18.5, time: "21 min ago", status: "refunded" },
        { id: "ORD-4817", customer: "Walk-in", items: 4, amount: 33.0, time: "35 min ago", status: "completed" },
    ],
    insights: [
        { type: "positive", message: "Saturday sales are 48% higher than the weekly average." },
        { type: "warning", message: "Milk stock is critically low. Expected to run out in ~2 hours." },
        { type: "positive", message: "Repeat customer rate went up by 6% this week." },
        { type: "info", message: "Recommend running a promo on Matcha Latte – 5 days with 0 sales." },
    ],
};

// ─── Sales & Revenue ─────────────────────────────────────────────────────────
export const salesData = {
    revenueByProduct: [
        { name: "Espresso", revenue: 12000, profit: 8000 },
        { name: "Latte", revenue: 18000, profit: 12000 },
        { name: "Cappuccino", revenue: 15000, profit: 10000 },
        { name: "Cold Brew", revenue: 9000, profit: 7000 },
        { name: "Pastries", revenue: 14000, profit: 5000 },
        { name: "Sandwiches", revenue: 10000, profit: 4500 },
    ],
    dailyTrend: [
        { date: "Feb 14", sales: 3800 },
        { date: "Feb 15", sales: 4200 },
        { date: "Feb 16", sales: 3600 },
        { date: "Feb 17", sales: 5100 },
        { date: "Feb 18", sales: 4800 },
        { date: "Feb 19", sales: 6200 },
        { date: "Feb 20", sales: 5800 },
    ],
    weeklyTrend: [
        { week: "Wk 1", sales: 28000 },
        { week: "Wk 2", sales: 31500 },
        { week: "Wk 3", sales: 27200 },
        { week: "Wk 4", sales: 35800 },
    ],
    monthlyTrend: [
        { month: "Sep", sales: 95000 },
        { month: "Oct", sales: 112000 },
        { month: "Nov", sales: 108000 },
        { month: "Dec", sales: 134000 },
        { month: "Jan", sales: 118000 },
        { month: "Feb", sales: 124500 },
    ],
    peakHoursData: [
        { hour: "7am", avgSales: 420, orders: 18 },
        { hour: "8am", avgSales: 680, orders: 34 },
        { hour: "9am", avgSales: 1120, orders: 56 },
        { hour: "10am", avgSales: 1950, orders: 98 },
        { hour: "11am", avgSales: 1620, orders: 81 },
        { hour: "12pm", avgSales: 1340, orders: 67 },
        { hour: "1pm", avgSales: 1060, orders: 53 },
        { hour: "2pm", avgSales: 780, orders: 39 },
        { hour: "3pm", avgSales: 690, orders: 34 },
        { hour: "4pm", avgSales: 840, orders: 42 },
        { hour: "5pm", avgSales: 1280, orders: 64 },
        { hour: "6pm", avgSales: 1740, orders: 87 },
        { hour: "7pm", avgSales: 1380, orders: 69 },
        { hour: "8pm", avgSales: 720, orders: 36 },
    ],
    peakDaysData: [
        { day: "Mon", sales: 14200, orders: 284 },
        { day: "Tue", sales: 13100, orders: 262 },
        { day: "Wed", sales: 15800, orders: 316 },
        { day: "Thu", sales: 12700, orders: 254 },
        { day: "Fri", sales: 17200, orders: 344 },
        { day: "Sat", sales: 21300, orders: 426 },
        { day: "Sun", sales: 18400, orders: 368 },
    ],
    topSellingItems: [
        { id: 1, name: "Classic Latte", category: "Coffee", sales: 580, revenue: 2900, growth: "+18%" },
        { id: 2, name: "Iced Caramel Macchiato", category: "Coffee", sales: 450, revenue: 2700, growth: "+12%" },
        { id: 3, name: "Avocado Toast", category: "Food", sales: 320, revenue: 2560, growth: "+5%" },
        { id: 4, name: "Cappuccino", category: "Coffee", sales: 290, revenue: 1740, growth: "+3%" },
        { id: 5, name: "Croissant", category: "Bakery", sales: 280, revenue: 840, growth: "-2%" },
    ],
    slowMovingItems: [
        { id: 6, name: "Matcha Latte", category: "Tea", daysSinceSale: 5, stockLevel: 45 },
        { id: 7, name: "Blueberry Muffin", category: "Bakery", daysSinceSale: 3, stockLevel: 12 },
        { id: 8, name: "Herbal Tea Blend", category: "Tea", daysSinceSale: 7, stockLevel: 28 },
        { id: 9, name: "Gluten-Free Brownie", category: "Bakery", daysSinceSale: 4, stockLevel: 18 },
    ],
    campaignAnalysis: [
        { name: "Week -2 (Pre)", sales: 43000, label: "Pre" },
        { name: "Week -1 (Pre)", sales: 45500, label: "Pre" },
        { name: "Campaign Wk 1", sales: 61000, label: "Campaign" },
        { name: "Campaign Wk 2", sales: 67000, label: "Campaign" },
        { name: "Week +1 (Post)", sales: 54000, label: "Post" },
        { name: "Week +2 (Post)", sales: 51000, label: "Post" },
    ],
    recommendations: [
        { type: "warning", message: "\"Latte\" sells well but contributes only 12% profit due to high discounting. Review promo frequency." },
        { type: "info", message: "Adding a bundle deal for \"Espresso + Croissant\" could boost morning revenue by est. 8%." },
        { type: "success", message: "\"Cappuccino\" has the best margin ratio. Consider featuring it more prominently." },
    ],
    forecast: {
        tomorrow: {
            estimated: 4850,
            base: 4500,
            confidence: "Likely" as "High confidence" | "Likely" | "Rough estimate",
            factors: [
                { type: "day_pattern", label: "Friday Spike", effect: "+15%", desc: "Fridays average 15% higher than midweek baseline due to weekend traffic start" },
                { type: "weather", label: "Sunny ☀️", effect: "+5%", desc: "Clear skies and warm temperatures boost outdoor patio usage and cold beverage sales" },
                { type: "event", label: "Farmers Market", effect: "+8%", desc: "Local Farmers Market on the street increases walking foot traffic" }
            ]
        },
        thisWeek: {
            estimated: 32400,
            base: 31000,
            confidence: "High confidence" as "High confidence" | "Likely" | "Rough estimate",
            factors: [
                { type: "day_pattern", label: "Weekend Spike", effect: "+22%", desc: "Saturday and Sunday breakfast rushes consistently drive peak margins" },
                { type: "weather", label: "Mild Weather", effect: "+3%", desc: "Favorable forecast across the week ensures stable customer attendance" }
            ]
        }
    },
    targetProgress: {
        daily: { current: 3100, target: 4500, label: "Daily Sales", period: "Today" },
        weekly: { current: 24800, target: 28000, label: "Weekly Sales Goal", period: "This Week" },
        monthly: { current: 124500, target: 120000, label: "Monthly Revenue Target", period: "Feb" }
    },
    priceImpact: [
        {
            item: "Classic Latte",
            oldPrice: 4.50,
            newPrice: 4.80,
            date: "Feb 1",
            volumeChange: -2,
            revenueChange: 5,
            weeklyRevenueDelta: "+$240/week",
            volumeHistory: [142, 140, 138, 137, 138, 139, 140],
            status: "Positive"
        },
        {
            item: "Avocado Toast",
            oldPrice: 7.50,
            newPrice: 8.50,
            date: "Jan 15",
            volumeChange: -12,
            revenueChange: -1,
            weeklyRevenueDelta: "-$15/week",
            volumeHistory: [88, 85, 80, 78, 77, 77, 78],
            status: "Negative"
        },
        {
            item: "Cold Brew",
            oldPrice: 4.00,
            newPrice: 4.50,
            date: "Feb 10",
            volumeChange: 12,
            revenueChange: 11,
            weeklyRevenueDelta: "+$180/week",
            volumeHistory: [92, 95, 98, 102, 104, 105, 106],
            status: "Positive"
        }
    ]
};

// ─── Customers ───────────────────────────────────────────────────────────────
export const customerData = {
    newVsRepeat: [
        { name: "Repeat", value: 1020 },
        { name: "New", value: 400 },
    ],
    loyaltyStats: {
        totalMembers: 842,
        activeThisMonth: 614,
        pointsRedeemed: 12480,
        avgPointsPerMember: 280,
    },
    loyaltyTiers: [
        { tier: "Bronze", count: 480, color: "#cd7f32" },
        { tier: "Silver", count: 220, color: "#c0c0c0" },
        { tier: "Gold", count: 112, color: "#f0b429" },
        { tier: "Platinum", count: 30, color: "#8b5cf6" },
    ],
    topCustomers: [
        { name: "Alex Johnson", visits: 45, totalSpent: 1200, points: 450, tier: "Gold" },
        { name: "Sarah Miller", visits: 38, totalSpent: 950, points: 380, tier: "Silver" },
        { name: "Michael Chen", visits: 32, totalSpent: 820, points: 320, tier: "Silver" },
        { name: "Lisa Park", visits: 28, totalSpent: 670, points: 267, tier: "Bronze" },
        { name: "Tom Richards", visits: 24, totalSpent: 580, points: 232, tier: "Bronze" },
    ],
    atRiskCustomers: [
        { name: "John Doe", lastVisit: "15 days ago", reason: "Usually visits weekly", spendPattern: "High", daysInactive: 15 },
        { name: "Jane Smith", lastVisit: "12 days ago", reason: "Missing morning routine", spendPattern: "Medium", daysInactive: 12 },
        { name: "Carlos Reyes", lastVisit: "18 days ago", reason: "Used to visit bi-weekly", spendPattern: "High", daysInactive: 18 },
        { name: "Priya Sharma", lastVisit: "10 days ago", reason: "Avid loyalty member", spendPattern: "Medium", daysInactive: 10 },
    ],
    repeatTrend: [
        { month: "Sep", new: 52, repeat: 148 },
        { month: "Oct", new: 68, repeat: 162 },
        { month: "Nov", new: 45, repeat: 175 },
        { month: "Dec", new: 92, repeat: 188 },
        { month: "Jan", new: 61, repeat: 194 },
        { month: "Feb", new: 74, repeat: 210 },
    ],
};

// ─── Inventory ───────────────────────────────────────────────────────────────
export const inventoryData = {
    stockLevels: [
        { item: "Coffee Beans (kg)", current: 12, min: 10, max: 50, unit: "kg", velocity: "Fast" },
        { item: "Milk (L)", current: 5, min: 15, max: 40, unit: "L", velocity: "Fast" },
        { item: "Paper Cups", current: 1200, min: 500, max: 5000, unit: "pcs", velocity: "Normal" },
        { item: "Sugar (kg)", current: 8, min: 5, max: 20, unit: "kg", velocity: "Normal" },
        { item: "Caramel Syrup (L)", current: 18, min: 5, max: 20, unit: "L", velocity: "Fast" },
        { item: "Oat Milk (L)", current: 22, min: 5, max: 20, unit: "L", velocity: "Slow" },
        { item: "Pastry Mix (kg)", current: 3, min: 5, max: 15, unit: "kg", velocity: "Normal" },
        { item: "Vanilla Syrup (L)", current: 8, min: 3, max: 12, unit: "L", velocity: "Normal" },
    ],
    restockSuggestions: [
        { item: "Milk (L)", suggested: 35, urgency: "High", reason: "Below safety stock – could run out in 2h at peak demand" },
        { item: "Coffee Beans", suggested: 25, urgency: "Medium", reason: "Predictive demand increase next weekend (+28%)" },
        { item: "Pastry Mix (kg)", suggested: 12, urgency: "High", reason: "Below minimum threshold for morning bake." },
        { item: "Caramel Syrup", suggested: 5, urgency: "Low", reason: "Approaching max capacity – review ordering schedule." },
    ],
    movementChart: [
        { item: "Coffee Beans", sales: 320 },
        { item: "Milk", sales: 280 },
        { item: "Caramel Syrup", sales: 210 },
        { item: "Oat Milk", sales: 95 },
        { item: "Pastry Mix", sales: 75 },
        { item: "Sugar", sales: 60 },
    ],
    // Synthetic historical sales data for the what-if price slider
    historicalSalesForPricing: Array.from({ length: 40 }).map((_, i) => {
        const price = 4.0 + Math.random() * 2.5; // Price varies between 4.0 and 6.5
        const elasticity = -1.2; // Elasticity of -1.2
        const basePrice = 5.0;
        const baseUnits = 150;
        const projectedUnits = baseUnits * (1 + elasticity * (price - basePrice) / basePrice);
        const noise = (Math.random() * 20 - 10);
        return {
            price,
            unitsSold: Math.max(10, Math.round(projectedUnits + noise)),
            period: `Day ${i + 1}`
        };
    })
};

// ─── Staff ───────────────────────────────────────────────────────────────────
export const staffData = [
    { name: "Emma Wilson", role: "Senior Barista", orders: 245, avgTime: "4.2m", feedback: 4.8, revenue: 5960, shift: "Morning" },
    { name: "Liam Davis", role: "Barista", orders: 210, avgTime: "4.5m", feedback: 4.9, revenue: 5100, shift: "Morning" },
    { name: "Sophia Brown", role: "Barista", orders: 195, avgTime: "5.1m", feedback: 4.6, revenue: 4680, shift: "Evening" },
    { name: "James Taylor", role: "Junior Barista", orders: 168, avgTime: "5.8m", feedback: 4.3, revenue: 4020, shift: "Evening" },
    { name: "Aisha Patel", role: "Shift Lead", orders: 255, avgTime: "3.9m", feedback: 4.9, revenue: 6240, shift: "Morning" },
];

export const shiftData = [
    { shift: "Morning (7–1pm)", orders: 680, avgTime: 4.2, revenue: 16800, staff: 3 },
    { shift: "Afternoon (1–5pm)", orders: 320, avgTime: 4.8, revenue: 7800, staff: 2 },
    { shift: "Evening (5–9pm)", orders: 420, avgTime: 4.5, revenue: 10500, staff: 2 },
];

export const staffHourlyOrders = [
    { hour: "7am", Emma: 18, Liam: 15, Sophia: 0, James: 0, Aisha: 22 },
    { hour: "8am", Emma: 32, Liam: 28, Sophia: 0, James: 0, Aisha: 35 },
    { hour: "9am", Emma: 45, Liam: 40, Sophia: 0, James: 0, Aisha: 48 },
    { hour: "10am", Emma: 52, Liam: 48, Sophia: 0, James: 0, Aisha: 55 },
    { hour: "11am", Emma: 42, Liam: 38, Sophia: 0, James: 0, Aisha: 44 },
    { hour: "12pm", Emma: 38, Liam: 35, Sophia: 0, James: 0, Aisha: 40 },
    { hour: "1pm", Emma: 0, Liam: 0, Sophia: 30, James: 25, Aisha: 0 },
    { hour: "2pm", Emma: 0, Liam: 0, Sophia: 28, James: 22, Aisha: 0 },
    { hour: "3pm", Emma: 0, Liam: 0, Sophia: 25, James: 18, Aisha: 0 },
    { hour: "4pm", Emma: 0, Liam: 0, Sophia: 32, James: 24, Aisha: 0 },
    { hour: "5pm", Emma: 0, Liam: 0, Sophia: 38, James: 30, Aisha: 0 },
    { hour: "6pm", Emma: 0, Liam: 0, Sophia: 42, James: 34, Aisha: 0 },
    { hour: "7pm", Emma: 0, Liam: 0, Sophia: 35, James: 28, Aisha: 0 },
];

// ─── Order History ────────────────────────────────────────────────────────────
export const orderHistory = [
    { id: "ORD-4821", customer: "Alex Johnson", items: ["Classic Latte x2", "Croissant x1"], total: 28.50, time: "13:42", date: "Feb 20, 2026", status: "completed", payMethod: "Card" },
    { id: "ORD-4820", customer: "Sarah Miller", items: ["Espresso x1"], total: 6.00, time: "13:36", date: "Feb 20, 2026", status: "completed", payMethod: "Cash" },
    { id: "ORD-4819", customer: "Walk-in", items: ["Cappuccino x2", "Sandwich x2", "Juice x1"], total: 42.00, time: "13:30", date: "Feb 20, 2026", status: "completed", payMethod: "Card" },
    { id: "ORD-4818", customer: "Michael Chen", items: ["Iced Latte x2"], total: 18.50, time: "13:23", date: "Feb 20, 2026", status: "refunded", payMethod: "Card" },
    { id: "ORD-4817", customer: "Walk-in", items: ["Cold Brew x3", "Muffin x1"], total: 33.00, time: "13:09", date: "Feb 20, 2026", status: "completed", payMethod: "Cash" },
    { id: "ORD-4816", customer: "Lisa Park", items: ["Matcha Latte x1", "Cookie x2"], total: 14.00, time: "12:58", date: "Feb 20, 2026", status: "completed", payMethod: "Loyalty" },
    { id: "ORD-4815", customer: "Tom Richards", items: ["Espresso x2", "Toast x1"], total: 19.00, time: "12:44", date: "Feb 20, 2026", status: "completed", payMethod: "Card" },
    { id: "ORD-4814", customer: "Priya Sharma", items: ["Latte x1"], total: 7.50, time: "12:32", date: "Feb 20, 2026", status: "pending", payMethod: "Card" },
    { id: "ORD-4813", customer: "Carlos Reyes", items: ["Cold Brew x1", "Avocado Toast x1"], total: 22.50, time: "12:18", date: "Feb 20, 2026", status: "completed", payMethod: "Cash" },
    { id: "ORD-4812", customer: "Walk-in", items: ["Cappuccino x1", "Croissant x2"], total: 17.00, time: "12:05", date: "Feb 20, 2026", status: "completed", payMethod: "Card" },
];

// ─── Profit ───────────────────────────────────────────────────────────────────
export const profitData = {
    byCategory: [
        { item: "Coffee", gross: 52000, cogs: 15600, net: 36400, refund: 650, margin: 70 },
        { item: "Food", gross: 28000, cogs: 13440, net: 14560, refund: 1120, margin: 52 },
        { item: "Retail", gross: 18000, cogs: 7200, net: 10800, refund: 180, margin: 60 },
        { item: "Beverages", gross: 12000, cogs: 5280, net: 6720, refund: 240, margin: 56 },
    ],
    byProduct: [
        { name: "Classic Latte", revenue: 18000, cogs: 5400, profit: 12600, margin: 70 },
        { name: "Iced Caramel Macchiato", revenue: 16200, cogs: 5670, profit: 10530, margin: 65 },
        { name: "Cappuccino", revenue: 14700, cogs: 4410, profit: 10290, margin: 70 },
        { name: "Avocado Toast", revenue: 12800, cogs: 6144, profit: 6656, margin: 52 },
        { name: "Cold Brew", revenue: 10800, cogs: 3780, profit: 7020, margin: 65 },
        { name: "Croissant", revenue: 5040, cogs: 2520, profit: 2520, margin: 50 },
    ],
    refundReasons: [
        { reason: "Wrong Order", count: 12, value: 145 },
        { reason: "Quality Issue", count: 8, value: 92 },
        { reason: "Out of Stock", count: 5, value: 68 },
        { reason: "Customer Changed Mind", count: 3, value: 34 },
    ],
    grossVsNet: [
        { month: "Sep", gross: 95000, net: 61000 },
        { month: "Oct", gross: 112000, net: 72000 },
        { month: "Nov", gross: 108000, net: 68000 },
        { month: "Dec", gross: 134000, net: 88000 },
        { month: "Jan", gross: 118000, net: 76000 },
        { month: "Feb", gross: 124500, net: 80000 },
    ],
};

// ─── Expenses ─────────────────────────────────────────────────────────────────
export const expensesData = {
    summary: {
        totalExpenses: 44500,
        budgeted: 48000,
        variance: -3500,       // underspend (positive = good)
        percentOfRevenue: 35.7,
    },
    byCategory: [
        { category: "Labor", amount: 18200, budget: 19000, color: "#3b82f6" },
        { category: "COGS", amount: 10800, budget: 11500, color: "#8b5cf6" },
        { category: "Rent", amount: 6500, budget: 6500, color: "#ec4899" },
        { category: "Utilities", amount: 2800, budget: 3000, color: "#f59e0b" },
        { category: "Marketing", amount: 3200, budget: 4000, color: "#10b981" },
        { category: "Supplies", amount: 1800, budget: 2000, color: "#06b6d4" },
        { category: "Maintenance", amount: 1200, budget: 2000, color: "#6366f1" },
    ],
    monthlyTrend: [
        { month: "Sep", labor: 17400, cogs: 10200, rent: 6500, utilities: 2600, marketing: 3800, supplies: 1600, maintenance: 800 },
        { month: "Oct", labor: 18000, cogs: 10900, rent: 6500, utilities: 2900, marketing: 4100, supplies: 1800, maintenance: 1100 },
        { month: "Nov", labor: 17800, cogs: 10500, rent: 6500, utilities: 3100, marketing: 3600, supplies: 1700, maintenance: 900 },
        { month: "Dec", labor: 19800, cogs: 12200, rent: 6500, utilities: 2800, marketing: 5200, supplies: 2100, maintenance: 1400 },
        { month: "Jan", labor: 18500, cogs: 11100, rent: 6500, utilities: 3200, marketing: 3900, supplies: 1900, maintenance: 1000 },
        { month: "Feb", labor: 18200, cogs: 10800, rent: 6500, utilities: 2800, marketing: 3200, supplies: 1800, maintenance: 1200 },
    ],
    pieData: [
        { name: "Labor", value: 18200 },
        { name: "COGS", value: 10800 },
        { name: "Rent", value: 6500 },
        { name: "Utilities", value: 2800 },
        { name: "Marketing", value: 3200 },
        { name: "Supplies", value: 1800 },
        { name: "Maintenance", value: 1200 },
    ],
};

// ─── Growth Tracker ───────────────────────────────────────────────────────────
export const growthData = {
    kpis: [
        { label: "Revenue Growth (MoM)", value: "+6.4%", trend: "up", prev: "$116,900", curr: "$124,500" },
        { label: "Order Growth (MoM)", value: "+5.8%", trend: "up", prev: "1,342", curr: "1,420" },
        { label: "Avg Order Value", value: "+2.1%", trend: "up", prev: "$86.40", curr: "$88.60" },
        { label: "Customer Growth (MoM)", value: "+9.2%", trend: "up", prev: "641", curr: "700" },
        { label: "Profit Margin", value: "-0.8%", trend: "down", prev: "34.8%", curr: "34.0%" },
        { label: "Refund Rate", value: "-0.3%", trend: "up", prev: "3.4%", curr: "3.1%" },
    ],
    targetVsActual: [
        { month: "Sep", target: 100000, actual: 95000 },
        { month: "Oct", target: 108000, actual: 112000 },
        { month: "Nov", target: 115000, actual: 108000 },
        { month: "Dec", target: 120000, actual: 134000 },
        { month: "Jan", target: 122000, actual: 118000 },
        { month: "Feb", target: 128000, actual: 124500 },
    ],
    yoyComparison: [
        { month: "Sep", thisYear: 95000, lastYear: 78000 },
        { month: "Oct", thisYear: 112000, lastYear: 88000 },
        { month: "Nov", thisYear: 108000, lastYear: 92000 },
        { month: "Dec", thisYear: 134000, lastYear: 108000 },
        { month: "Jan", thisYear: 118000, lastYear: 97000 },
        { month: "Feb", thisYear: 124500, lastYear: 102000 },
    ],
    categoryGrowth: [
        { category: "Coffee", growth: 18.2 },
        { category: "Food", growth: 12.4 },
        { category: "Beverages", growth: 7.8 },
        { category: "Retail", growth: -2.1 },
    ],
};

// ─── Heatmap (Day × Hour sales grid) ─────────────────────────────────────────
// rows = days, cols = hours 7am–9pm
export const heatmapData = {
    hours: ["7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm"],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    // values[day][hour] = order count
    values: [
        [8, 18, 34, 55, 48, 40, 36, 28, 22, 26, 38, 52, 44, 30, 14], // Mon
        [6, 16, 30, 50, 44, 37, 32, 24, 20, 23, 35, 48, 40, 27, 12], // Tue
        [10, 22, 38, 60, 54, 44, 40, 30, 25, 30, 44, 58, 50, 34, 16], // Wed
        [7, 17, 32, 52, 46, 38, 34, 25, 21, 24, 37, 50, 42, 28, 13], // Thu
        [12, 26, 44, 68, 62, 52, 46, 35, 28, 34, 50, 65, 56, 38, 20], // Fri
        [18, 36, 58, 88, 80, 68, 60, 46, 38, 46, 66, 84, 72, 50, 28], // Sat
        [15, 30, 50, 75, 68, 58, 52, 40, 33, 40, 58, 74, 63, 44, 24], // Sun
    ],
};

// ─── Notifications ────────────────────────────────────────────────────────────
export type NotificationItem = {
    id: string;
    type: "alert" | "info" | "success" | "warning";
    title: string;
    message: string;
    time: string;
    read: boolean;
};

export const notificationsData: NotificationItem[] = [
    { id: "n1", type: "alert", title: "Low Stock", message: "Milk (L) is critically low — currently at 5L, below the 15L minimum threshold.", time: "2 min ago", read: false },
    { id: "n2", type: "alert", title: "Low Stock", message: "Pastry Mix is below minimum. Morning bake may be affected.", time: "8 min ago", read: false },
    { id: "n3", type: "warning", title: "Slow Moving Item", message: "Matcha Latte has had 0 sales for 5 days with 45 units in stock.", time: "22 min ago", read: false },
    { id: "n4", type: "success", title: "Sales Target Hit", message: "Saturday crossed $21,000 — the weekly sales target hit ahead of schedule!", time: "1 hr ago", read: true },
    { id: "n5", type: "info", title: "At-Risk Customer", message: "John Doe hasn't visited in 15 days. Consider sending a re-engagement offer.", time: "2 hrs ago", read: true },
    { id: "n6", type: "warning", title: "Refund Spike", message: '3 refunds logged for "Wrong Order" in the last hour. Review order flow.', time: "3 hrs ago", read: true },
    { id: "n7", type: "info", title: "Campaign Active", message: "Summer Coffee Blast campaign is live. 142 customers have been notified.", time: "5 hrs ago", read: true },
    { id: "n8", type: "success", title: "New Loyalty Member", "message": "14 new loyalty sign-ups recorded today — a daily record!", time: "6 hrs ago", read: true },
];

// ─── Phantom Revenue ──────────────────────────────────────────────────────────
// Raw event data feeds estimateLostRevenue(); trend + period totals are pre-keyed per range.
export const phantomRevenueData = {
    lastKnownPrices: {
        "Oat Milk Latte": 6.5,
        "Matcha Latte": 6.0,
        "Almond Croissant": 4.5,
        "Cold Brew": 5.5,
        "Blueberry Muffin": 3.5,
        "Herbal Tea Blend": 4.0,
        "Vanilla Latte": 6.0,
        "Avocado Toast": 8.0,
    } as Record<string, number>,

    today: {
        failedLookups: [
            { productName: "Oat Milk Latte", timestamp: "09:15", attemptedQty: 2 },
            { productName: "Almond Croissant", timestamp: "09:32", attemptedQty: 1 },
            { productName: "Matcha Latte", timestamp: "10:18", attemptedQty: 1 },
            { productName: "Oat Milk Latte", timestamp: "11:05", attemptedQty: 1 },
            { productName: "Blueberry Muffin", timestamp: "12:22", attemptedQty: 2 },
            { productName: "Cold Brew", timestamp: "14:10", attemptedQty: 1 },
            { productName: "Herbal Tea Blend", timestamp: "15:30", attemptedQty: 1 },
        ],
        outOfStockEvents: [
            { productName: "Oat Milk Latte", timestamp: "09:00", estimatedPrice: 6.5, estimatedQty: 4 },
            { productName: "Almond Croissant", timestamp: "09:30", estimatedPrice: 4.5, estimatedQty: 3 },
            { productName: "Cold Brew", timestamp: "13:00", estimatedPrice: 5.5, estimatedQty: 2 },
            { productName: "Blueberry Muffin", timestamp: "11:45", estimatedPrice: 3.5, estimatedQty: 3 },
        ],
        voidedForUnavailability: [
            { id: "V001", productName: "Matcha Latte", timestamp: "10:15", amount: 12.0, qty: 2 },
            { id: "V002", productName: "Oat Milk Latte", timestamp: "11:00", amount: 6.5, qty: 1 },
        ],
        previousPeriodTotal: 198,
        actualRevenue: 18400,
        trendPoints: [
            { label: "7am", value: 0 },
            { label: "8am", value: 6.5 },
            { label: "9am", value: 45.5 },
            { label: "10am", value: 71.5 },
            { label: "11am", value: 89.5 },
            { label: "12pm", value: 100.0 },
            { label: "1pm", value: 111.0 },
            { label: "2pm", value: 117.0 },
            { label: "3pm", value: 121.0 },
            { label: "4pm", value: 121.0 },
            { label: "5pm", value: 121.0 },
        ],
    },

    week: {
        failedLookups: [
            { productName: "Oat Milk Latte", timestamp: "Mon", attemptedQty: 8 },
            { productName: "Matcha Latte", timestamp: "Tue", attemptedQty: 6 },
            { productName: "Almond Croissant", timestamp: "Wed", attemptedQty: 10 },
            { productName: "Cold Brew", timestamp: "Thu", attemptedQty: 7 },
            { productName: "Blueberry Muffin", timestamp: "Fri", attemptedQty: 9 },
            { productName: "Herbal Tea Blend", timestamp: "Sat", attemptedQty: 5 },
            { productName: "Oat Milk Latte", timestamp: "Sun", attemptedQty: 6 },
            { productName: "Vanilla Latte", timestamp: "Fri", attemptedQty: 4 },
        ],
        outOfStockEvents: [
            { productName: "Oat Milk Latte", timestamp: "Mon", estimatedPrice: 6.5, estimatedQty: 18 },
            { productName: "Almond Croissant", timestamp: "Wed", estimatedPrice: 4.5, estimatedQty: 22 },
            { productName: "Cold Brew", timestamp: "Thu", estimatedPrice: 5.5, estimatedQty: 14 },
            { productName: "Matcha Latte", timestamp: "Sat", estimatedPrice: 6.0, estimatedQty: 12 },
            { productName: "Blueberry Muffin", timestamp: "Fri", estimatedPrice: 3.5, estimatedQty: 20 },
            { productName: "Avocado Toast", timestamp: "Sun", estimatedPrice: 8.0, estimatedQty: 6 },
        ],
        voidedForUnavailability: [
            { id: "V010", productName: "Matcha Latte", timestamp: "Mon", amount: 24.0, qty: 4 },
            { id: "V011", productName: "Oat Milk Latte", timestamp: "Tue", amount: 19.5, qty: 3 },
            { id: "V012", productName: "Cold Brew", timestamp: "Sat", amount: 27.5, qty: 5 },
        ],
        previousPeriodTotal: 1420,
        actualRevenue: 35800,
        trendPoints: [
            { label: "Mon", value: 185 },
            { label: "Tue", value: 240 },
            { label: "Wed", value: 310 },
            { label: "Thu", value: 265 },
            { label: "Fri", value: 380 },
            { label: "Sat", value: 520 },
            { label: "Sun", value: 340 },
        ],
    },

    month: {
        failedLookups: [
            { productName: "Oat Milk Latte", timestamp: "Wk1", attemptedQty: 28 },
            { productName: "Matcha Latte", timestamp: "Wk1", attemptedQty: 22 },
            { productName: "Almond Croissant", timestamp: "Wk2", attemptedQty: 35 },
            { productName: "Cold Brew", timestamp: "Wk2", attemptedQty: 18 },
            { productName: "Blueberry Muffin", timestamp: "Wk3", attemptedQty: 30 },
            { productName: "Herbal Tea Blend", timestamp: "Wk3", attemptedQty: 14 },
            { productName: "Vanilla Latte", timestamp: "Wk4", attemptedQty: 20 },
            { productName: "Avocado Toast", timestamp: "Wk4", attemptedQty: 12 },
            { productName: "Oat Milk Latte", timestamp: "Wk4", attemptedQty: 24 },
        ],
        outOfStockEvents: [
            { productName: "Oat Milk Latte", timestamp: "Wk1", estimatedPrice: 6.5, estimatedQty: 62 },
            { productName: "Almond Croissant", timestamp: "Wk2", estimatedPrice: 4.5, estimatedQty: 78 },
            { productName: "Matcha Latte", timestamp: "Wk1", estimatedPrice: 6.0, estimatedQty: 48 },
            { productName: "Cold Brew", timestamp: "Wk3", estimatedPrice: 5.5, estimatedQty: 42 },
            { productName: "Blueberry Muffin", timestamp: "Wk2", estimatedPrice: 3.5, estimatedQty: 65 },
            { productName: "Avocado Toast", timestamp: "Wk4", estimatedPrice: 8.0, estimatedQty: 24 },
            { productName: "Herbal Tea Blend", timestamp: "Wk3", estimatedPrice: 4.0, estimatedQty: 36 },
        ],
        voidedForUnavailability: [
            { id: "V020", productName: "Matcha Latte", timestamp: "Wk1", amount: 84.0, qty: 14 },
            { id: "V021", productName: "Oat Milk Latte", timestamp: "Wk2", amount: 78.0, qty: 12 },
            { id: "V022", productName: "Cold Brew", timestamp: "Wk3", amount: 110.0, qty: 20 },
            { id: "V023", productName: "Almond Croissant", timestamp: "Wk4", amount: 67.5, qty: 15 },
        ],
        previousPeriodTotal: 6100,
        actualRevenue: 124500,
        trendPoints: [
            { label: "Wk 1", value: 1680 },
            { label: "Wk 2", value: 1920 },
            { label: "Wk 3", value: 1840 },
            { label: "Wk 4", value: 1880 },
        ],
    },
} as const;

export const paymentMethods = [
    { name: "Esewa", value: 35 },
    { name: "Khalti", value: 15 },
    { name: "QR", value: 25 },
    { name: "Cash", value: 25 }
];
export const lowStockAlerts = [
    { id: 1, name: "Coffee Beans (Arabica)", remaining: "2 kg", status: "critical" },
    { id: 2, name: "Milk (Full Cream)", remaining: "5 L", status: "warning" },
    { id: 3, name: "Sugar Packets", remaining: "100 pcs", status: "warning" }
];

export const timeWiseProductSales = [
    { time: "Morning (6am-11am)", product: "Classic Latte", volume: 120, revenue: 600 },
    { time: "Lunch (11am-2pm)", product: "Avocado Toast", volume: 85, revenue: 680 },
    { time: "Afternoon (2pm-5pm)", product: "Iced Caramel Macchiato", volume: 95, revenue: 570 },
    { time: "Evening (5pm-9pm)", product: "Matcha Cake", volume: 40, revenue: 320 }
];

export const cashFlowTrend = [
    { month: "Jan", inflow: 45000, outflow: 38000 },
    { month: "Feb", inflow: 48000, outflow: 41000 },
    { month: "Mar", inflow: 52000, outflow: 42000 },
    { month: "Apr", inflow: 56000, outflow: 46000 },
    { month: "May", inflow: 60000, outflow: 48000 },
    { month: "Jun", inflow: 65000, outflow: 50000 }
];
export const purchaseReturns = { totalCount: 24, totalValue: 1250, percentOfPurchases: 1.5 };

export const customerStatus = [
    { name: "Active", value: 1200 },
    { name: "Inactive", value: 450 },
    { name: "Churned", value: 150 }
];
export const referralTracking = [
    { id: "REF-001", referrer: "Alice Smith", referred: "John Doe", status: "completed", reward: "$10 Credit" },
    { id: "REF-002", referrer: "Bob Jones", referred: "Sarah Connor", status: "pending", reward: "Free Coffee" }
];
export const customerKPIs = { newThisMonth: 145, returningRate: "68%", ltv: "$450" };
