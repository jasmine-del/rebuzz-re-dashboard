// ─── Expense Analytics Data ───
// All numbers are illustrative for a mid-size Nepali café (monthly)

export interface CostRatio {
  id: string
  emoji: string
  label: string
  percent: number
  target: number
  change: number        // positive = cost went UP (bad), negative = went DOWN (good)
  status: 'healthy' | 'watch' | 'high'
}

export interface SpendOverview {
  totalSpend: number
  totalSpendChange: number   // % vs last month
  netProfit: number
  profitMargin: number
  fixedPercent: number
  variablePercent: number
  fixedAmount: number
  variableAmount: number
  fixedItems: string
  variableItems: string
}

export interface CategorySpend {
  emoji: string
  name: string
  amount: number
  change: number            // % change vs last month
}

export interface Supplier {
  rank: number
  name: string
  amount: number
  percentOfPurchases: number
}

export interface BudgetLine {
  category: string
  budget: number
  actual: number
}

export interface DeliveryPlatform {
  emoji: string
  name: string
  gross: number
  commission: number
  commissionPct: number
}

export interface WasteItem {
  name: string
  amount: number
}

export interface GasSpend {
  total: number
  change: number
  trend: { month: string; value: number }[]
}

export interface TaxBridge {
  vatInputCredit: number
  vatPaidPurchases: number
  serviceChargeCollected: number
  staffSharePct: number
  mgmtSharePct: number
}

// ─── Data ───

export const costRatios: CostRatio[] = [
  { id: 'food',      emoji: '🍳', label: 'Food cost',      percent: 34, target: 30, change: 2.1,  status: 'high' },
  { id: 'labour',    emoji: '👨‍🍳', label: 'Labour cost',    percent: 26, target: 30, change: -0.8, status: 'healthy' },
  { id: 'prime',     emoji: '🔥', label: 'Prime cost',     percent: 60, target: 60, change: 0.6,  status: 'watch' },
  { id: 'occupancy', emoji: '🏠', label: 'Occupancy',      percent: 7,  target: 10, change: -0.2, status: 'healthy' },
]

export const spendOverview: SpendOverview = {
  totalSpend: 980000,
  totalSpendChange: 6.2,
  netProfit: 215000,
  profitMargin: 18.0,
  fixedPercent: 42,
  variablePercent: 58,
  fixedAmount: 411600,
  variableAmount: 568400,
  fixedItems: 'Rent, salaries, insurance',
  variableItems: 'Ingredients, casual labour, delivery',
}

export const categorySpends: CategorySpend[] = [
  { emoji: '🥬', name: 'Food & ingredients',  amount: 340000, change: 3.2 },
  { emoji: '👨‍🍳', name: 'Staff wages',          amount: 260000, change: -0.8 },
  { emoji: '🏠', name: 'Rent & rates',         amount: 120000, change: 0 },
  { emoji: '🛵', name: 'Delivery commissions', amount: 95000,  change: 8.4 },
  { emoji: '📦', name: 'Packaging',            amount: 52000,  change: -2.1 },
  { emoji: '🔥', name: 'Utilities & gas',      amount: 45000,  change: 12.5 },
  { emoji: '📣', name: 'Marketing & ads',      amount: 38000,  change: -6.0 },
  { emoji: '🧹', name: 'Cleaning & misc',      amount: 30000,  change: 1.5 },
]

export const topSuppliers: Supplier[] = [
  { rank: 1, name: 'Himalayan Fresh Farms',  amount: 165000, percentOfPurchases: 27 },
  { rank: 2, name: 'Nepal Dairy Co-op',      amount: 98000,  percentOfPurchases: 16 },
  { rank: 3, name: 'Kathmandu Meat House',   amount: 88000,  percentOfPurchases: 14 },
  { rank: 4, name: 'SunRise Beverages',      amount: 82000,  percentOfPurchases: 13 },
  { rank: 5, name: 'Valley Packaging Ltd',   amount: 78000,  percentOfPurchases: 13 },
]
export const supplierOtherCount = 15
export const supplierOtherAmount = 109000
export const supplierTopPercent = 83

export const budgetLines: BudgetLine[] = [
  { category: 'Food & ingredients',   budget: 312000, actual: 340000 },
  { category: 'Staff wages',          budget: 268000, actual: 260000 },
  { category: 'Delivery commissions', budget: 86000,  actual: 95000 },
  { category: 'Utilities & gas',      budget: 40000,  actual: 45000 },
  { category: 'Packaging',            budget: 53000,  actual: 52000 },
  { category: 'Marketing & ads',      budget: 44000,  actual: 38000 },
  { category: 'Rent & rates',         budget: 120000, actual: 120000 },
]

export const deliveryData = {
  totalCommission: 95000,
  blendedCut: 25,
  netReceived: 285000,
  platforms: [
    { emoji: '🟠', name: 'Foodmandu', gross: 220000, commission: 26400, commissionPct: 22 },
    { emoji: '🔵', name: 'Pathao Food', gross: 160000, commission: 35200, commissionPct: 22 },
  ] as DeliveryPlatform[]
}

export const wastageData = {
  total: 25840,
  foodCostPercent: 7.6,
  target: 5,
  items: [
    { name: 'Milk (expired)', amount: 8200 },
    { name: 'Bakery items',   amount: 9600 },
    { name: 'Vegetables',     amount: 8040 },
  ] as WasteItem[]
}

export const gasData: GasSpend = {
  total: 18500,
  change: 18,
  trend: [
    { month: 'Sep', value: 12000 },
    { month: 'Oct', value: 13200 },
    { month: 'Nov', value: 14800 },
    { month: 'Dec', value: 15600 },
    { month: 'Jan', value: 15700 },
    { month: 'Feb', value: 18500 },
  ]
}

export const taxBridge: TaxBridge = {
  vatInputCredit: 41500,
  vatPaidPurchases: 319231,
  serviceChargeCollected: 98000,
  staffSharePct: 68,
  mgmtSharePct: 32,
}

// six-month total spend trend for the hero chart
export const spendTrend = [
  { month: 'Sep', value: 815000 },
  { month: 'Oct', value: 842000 },
  { month: 'Nov', value: 878000 },
  { month: 'Dec', value: 921000 },
  { month: 'Jan', value: 923000 },
  { month: 'Feb', value: 980000 },
]

// revenue assumed for ratio calculations
export const monthlyRevenue = 1195000

// helper
export function formatRs(n: number): string {
  return `Rs ${Math.round(n).toLocaleString('en-IN')}`
}
