"use client"

import { useState, useMemo } from "react"
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Cell
} from "recharts"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { TrendingDown, TrendingUp, Calendar, Flame, Search, Package, DollarSign, AlertTriangle, Trash2, Boxes, Clock } from "lucide-react"
import { inventoryData } from "@/lib/mock-data"

type TimeRange = "today" | "week" | "month"
const RANGE_LABELS: Record<TimeRange, string> = { today: "Today", week: "This Week", month: "This Month" }

const BAKERY_ITEMS_SALES: Record<TimeRange, { item: string; category: string; sold: number; velocity: "Fast" | "Normal" | "Slow"; trend: string }[]> = {
    today: [
        { item: "Almond Croissant",   category: "Bakery", sold: 48,  velocity: "Fast",   trend: "+22%" },
        { item: "Blueberry Muffin",   category: "Bakery", sold: 36,  velocity: "Fast",   trend: "+14%" },
        { item: "Avocado Toast",      category: "Food",   sold: 28,  velocity: "Normal", trend: "+5%"  },
        { item: "Banana Bread",       category: "Bakery", sold: 22,  velocity: "Normal", trend: "0%"   },
        { item: "Gluten-Free Brownie",category: "Bakery", sold: 8,   velocity: "Slow",   trend: "-8%"  },
        { item: "Herbal Tea Scone",   category: "Bakery", sold: 5,   velocity: "Slow",   trend: "-12%" },
    ],
    week: [
        { item: "Almond Croissant",   category: "Bakery", sold: 312, velocity: "Fast",   trend: "+18%" },
        { item: "Blueberry Muffin",   category: "Bakery", sold: 248, velocity: "Fast",   trend: "+11%" },
        { item: "Avocado Toast",      category: "Food",   sold: 194, velocity: "Normal", trend: "+4%"  },
        { item: "Banana Bread",       category: "Bakery", sold: 156, velocity: "Normal", trend: "-2%"  },
        { item: "Gluten-Free Brownie",category: "Bakery", sold: 55,  velocity: "Slow",   trend: "-9%"  },
        { item: "Herbal Tea Scone",   category: "Bakery", sold: 34,  velocity: "Slow",   trend: "-15%" },
    ],
    month: [
        { item: "Almond Croissant",   category: "Bakery", sold: 1280, velocity: "Fast",   trend: "+24%" },
        { item: "Blueberry Muffin",   category: "Bakery", sold: 1040, velocity: "Fast",   trend: "+16%" },
        { item: "Avocado Toast",      category: "Food",   sold: 820,  velocity: "Normal", trend: "+6%"  },
        { item: "Banana Bread",       category: "Bakery", sold: 660,  velocity: "Normal", trend: "-1%"  },
        { item: "Gluten-Free Brownie",category: "Bakery", sold: 230,  velocity: "Slow",   trend: "-10%" },
        { item: "Herbal Tea Scone",   category: "Bakery", sold: 145,  velocity: "Slow",   trend: "-18%" },
    ],
}

const VELOCITY_COLOR: Record<string, string> = {
    Fast:   "#10b981",
    Normal: "#3b82f6",
    Slow:   "#f59e0b",
}

const movementByRange: Record<TimeRange, typeof inventoryData.movementChart> = {
    today: inventoryData.movementChart,
    week:  inventoryData.movementChart.map(i => ({ ...i, sales: Math.round(i.sales * 7) })),
    month: inventoryData.movementChart.map(i => ({ ...i, sales: Math.round(i.sales * 30) })),
}

// ── Stock health summary (range-aware) ──────────────────────────────────────
type StockHealth = { inventoryValue: string; lowStock: number; deadStockValue: string; deadStockItems: number; wasteValue: string; wasteChange: string; wasteUp: boolean }
const STOCK_HEALTH: Record<TimeRange, StockHealth> = {
    today: { inventoryValue: "$8,420", lowStock: 3, deadStockValue: "$210", deadStockItems: 2, wasteValue: "$28",  wasteChange: "-12%", wasteUp: false },
    week:  { inventoryValue: "$8,420", lowStock: 5, deadStockValue: "$340", deadStockItems: 3, wasteValue: "$120", wasteChange: "-8%",  wasteUp: false },
    month: { inventoryValue: "$8,420", lowStock: 7, deadStockValue: "$540", deadStockItems: 4, wasteValue: "$470", wasteChange: "+3%",  wasteUp: true  },
}

// ── At-risk ingredient watchlist ────────────────────────────────────────────
type WatchStatus = "Critical" | "Expiring" | "Dead Stock" | "Overstock"
const STOCK_WATCHLIST: { item: string; category: string; level: string; status: WatchStatus; note: string }[] = [
    { item: "Oat Milk",          category: "Dairy Alt", level: "4 L left",     status: "Critical",   note: "Runs out ~2 PM at current pace — reorder +15 units before open." },
    { item: "Fresh Blueberries", category: "Produce",   level: "1.2 kg",       status: "Expiring",   note: "Use within 2 days — push the Blueberry Muffin bake to move it." },
    { item: "Matcha Powder",     category: "Dry Goods", level: "800 g",        status: "Dead Stock", note: "No movement in 5 days — bundle or promo it before it expires." },
    { item: "Vanilla Syrup",     category: "Syrups",    level: "3× par level", status: "Overstock",  note: "Overstocked — feature a Vanilla Latte to draw the level down." },
]
const WATCH_STYLE: Record<WatchStatus, { badge: string; bar: string }> = {
    "Critical":   { badge: "bg-red-100 text-red-700",       bar: "bg-red-400" },
    "Expiring":   { badge: "bg-amber-100 text-amber-700",   bar: "bg-amber-400" },
    "Dead Stock": { badge: "bg-slate-200 text-slate-600",   bar: "bg-slate-400" },
    "Overstock":  { badge: "bg-blue-100 text-blue-700",     bar: "bg-blue-400" },
}

export function InventorySection() {
    const [range, setRange] = useState<TimeRange>("today")
    const [tableSearch, setTableSearch] = useState("")
    const [tableUrgency, setTableUrgency] = useState<"All" | "High" | "Medium" | "Low">("All")

    const movementChart = useMemo(() => {
        const data = movementByRange[range]
        const max = Math.max(...data.map(d => d.sales))
        return data.map(d => ({
            ...d,
            velocity: (d.sales >= max * 0.66 ? "Fast" : d.sales >= max * 0.33 ? "Normal" : "Slow") as "Fast" | "Normal" | "Slow",
        }))
    }, [range])
    const bakeryItems   = useMemo(() => BAKERY_ITEMS_SALES[range], [range])
    const stock         = STOCK_HEALTH[range]
    const fastItems     = bakeryItems.filter(i => i.velocity === "Fast")
    const slowItems     = bakeryItems.filter(i => i.velocity === "Slow")

    const filteredRestock = useMemo(() => {
        return inventoryData.restockSuggestions.filter(s => {
            const matchesSearch  = s.item.toLowerCase().includes(tableSearch.toLowerCase()) ||
                                   s.reason.toLowerCase().includes(tableSearch.toLowerCase())
            const matchesUrgency = tableUrgency === "All" || s.urgency === tableUrgency
            return matchesSearch && matchesUrgency
        })
    }, [tableSearch, tableUrgency])

    return (
        <div className="space-y-8">
            {/* ── Time Range Selector ── */}
            <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span className="text-sm text-slate-500 font-medium mr-1">Time Range:</span>
                <div className="flex rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                    {(["today", "week", "month"] as TimeRange[]).map(r => (
                        <button
                            key={r}
                            onClick={() => setRange(r)}
                            className={"px-4 py-1.5 text-sm font-medium transition-all duration-200 " + (range === r ? "bg-blue-600 text-white shadow-inner" : "bg-white text-slate-600 hover:bg-slate-50")}
                        >
                            {RANGE_LABELS[r]}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Stock Health Summary ── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="shadow-sm border-slate-200">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                            <DollarSign className="h-5 w-5 text-emerald-600" />
                        </div>
                        <div>
                            <div className="text-xs font-medium text-slate-500">Inventory Value</div>
                            <div className="text-2xl font-bold text-slate-900">{stock.inventoryValue}</div>
                            <div className="text-[11px] text-slate-400">On-hand stock at cost</div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-slate-200">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
                            <AlertTriangle className="h-5 w-5 text-amber-600" />
                        </div>
                        <div>
                            <div className="text-xs font-medium text-slate-500">Low Stock Items</div>
                            <div className="text-2xl font-bold text-slate-900">{stock.lowStock}</div>
                            <div className="text-[11px] text-slate-400">Below reorder threshold</div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-slate-200">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
                            <Boxes className="h-5 w-5 text-slate-600" />
                        </div>
                        <div>
                            <div className="text-xs font-medium text-slate-500">Dead Stock</div>
                            <div className="text-2xl font-bold text-slate-900">{stock.deadStockValue}</div>
                            <div className="text-[11px] text-slate-400">{stock.deadStockItems} items idle 14d+</div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-slate-200">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-100">
                            <Trash2 className="h-5 w-5 text-rose-600" />
                        </div>
                        <div>
                            <div className="text-xs font-medium text-slate-500">Projected Waste</div>
                            <div className="text-2xl font-bold text-slate-900">{stock.wasteValue}</div>
                            <div className={"text-[11px] font-semibold " + (stock.wasteUp ? "text-rose-500" : "text-emerald-600")}>
                                {stock.wasteChange} vs last period
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Item Velocity Chart ── */}
            <Card className="shadow-sm border-slate-200">
                <CardHeader>
                    <CardTitle>Ingredient Movement</CardTitle>
                    <CardDescription>Daily usage volume of key ingredients for {RANGE_LABELS[range].toLowerCase()}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={movementChart} barCategoryGap="30%">
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="item" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                            <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
                            <Tooltip
                                contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 13 }}
                                formatter={(v: unknown) => [`${Number(v)} units`, "Used"]}
                            />
                            <Bar dataKey="sales" radius={[6, 6, 0, 0]}>
                                {movementChart.map((entry, idx) => (
                                    <Cell key={idx} fill={VELOCITY_COLOR[entry.velocity] || "#3b82f6"} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            {/* ── Fast vs Slow Moving Items ── */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="shadow-sm border-emerald-100 bg-emerald-50/20">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-emerald-800">
                            <Flame className="h-5 w-5 text-emerald-500" /> Fast Moving Items
                        </CardTitle>
                        <CardDescription>Your bestsellers — keep stocked and consider expanding</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {fastItems.map(item => (
                            <div key={item.item} className="flex items-center justify-between p-3 bg-white rounded-xl border border-emerald-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-8 rounded-full bg-emerald-400" />
                                    <div>
                                        <div className="text-sm font-semibold text-slate-800">{item.item}</div>
                                        <div className="text-xs text-slate-400">{item.category}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-slate-900">{item.sold} sold</div>
                                        <div className="text-xs font-semibold text-emerald-600">{item.trend}</div>
                                    </div>
                                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card className="shadow-sm border-amber-100 bg-amber-50/20">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-amber-800">
                            <TrendingDown className="h-5 w-5 text-amber-500" /> Slow Moving Items
                        </CardTitle>
                        <CardDescription>These need attention — check AI Insights for recommendations</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {slowItems.map(item => (
                            <div key={item.item} className="flex items-center justify-between p-3 bg-white rounded-xl border border-amber-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-8 rounded-full bg-amber-400" />
                                    <div>
                                        <div className="text-sm font-semibold text-slate-800">{item.item}</div>
                                        <div className="text-xs text-slate-400">{item.category}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-slate-900">{item.sold} sold</div>
                                        <div className="text-xs font-semibold text-red-500">{item.trend}</div>
                                    </div>
                                    <TrendingDown className="h-4 w-4 text-amber-500" />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* ── At-Risk Ingredient Watchlist ── */}
            <Card className="shadow-sm border-slate-200">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-slate-400" /> Ingredient Watchlist
                    </CardTitle>
                    <CardDescription>Perishables, dead stock and overstock that need action — {RANGE_LABELS[range]}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 md:grid-cols-2">
                    {STOCK_WATCHLIST.map(w => (
                        <div key={w.item} className="relative flex items-start gap-3 p-4 pl-5 rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
                            <div className={"absolute left-0 top-0 h-full w-1.5 " + WATCH_STYLE[w.status].bar} />
                            <div className="flex-1">
                                <div className="flex items-center justify-between gap-2 mb-1">
                                    <div className="text-sm font-semibold text-slate-800">{w.item}</div>
                                    <Badge className={"border-none text-[10px] font-bold px-2 " + WATCH_STYLE[w.status].badge}>{w.status}</Badge>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                                    <span>{w.category}</span>
                                    <span className="text-slate-300">·</span>
                                    <span className="font-medium text-slate-500">{w.level}</span>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed">{w.note}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* ── Predictive Restocking Table ── */}
            <Card className="shadow-sm border-slate-200 overflow-hidden">
                <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div>
                            <CardTitle className="text-xl font-bold">Predictive Restocking</CardTitle>
                            <CardDescription className="mt-1">AI-driven restock recommendations based on current velocity &amp; demand trends.</CardDescription>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <Input
                                    placeholder="Search inventory..."
                                    className="pl-9 w-[220px] bg-white border-slate-200"
                                    value={tableSearch}
                                    onChange={e => setTableSearch(e.target.value)}
                                />
                            </div>
                            <div className="flex bg-slate-200/50 p-1 rounded-lg border border-slate-200">
                                {["All", "High", "Medium", "Low"].map(u => (
                                    <button
                                        key={u}
                                        onClick={() => setTableUrgency(u as "All" | "High" | "Medium" | "Low")}
                                        className={"px-3 py-1.5 text-xs font-semibold rounded-md transition-all " + (tableUrgency === u ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50")}
                                    >
                                        {u}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-slate-50/50">
                            <TableRow className="border-slate-100">
                                <TableHead className="pl-6 font-semibold text-slate-600">Item</TableHead>
                                <TableHead className="text-right font-semibold text-slate-600">Suggested Restock</TableHead>
                                <TableHead className="font-semibold text-slate-600">Priority</TableHead>
                                <TableHead className="font-semibold text-slate-600">Reason</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredRestock.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center py-12 text-slate-500">
                                        No items found matching your filters.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredRestock.map(s => (
                                    <TableRow key={s.item} className="group hover:bg-slate-50/80 transition-colors border-slate-100">
                                        <TableCell className="pl-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={"p-2 rounded-xl flex items-center justify-center transition-colors shadow-sm " + (s.urgency === "High" ? "bg-red-50 text-red-500 group-hover:bg-red-100 border border-red-100" : s.urgency === "Medium" ? "bg-amber-50 text-amber-500 group-hover:bg-amber-100 border border-amber-100" : "bg-emerald-50 text-emerald-500 group-hover:bg-emerald-100 border border-emerald-100")}>
                                                    <Package className="h-4 w-4" />
                                                </div>
                                                <span className="font-bold text-slate-800">{s.item}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right py-4">
                                            <Badge variant="outline" className="bg-white border-slate-200 text-slate-800 font-bold px-2.5 py-1">
                                                +{s.suggested} units
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="py-4">
                                            <Badge className={"border-none shadow-sm font-bold tracking-wider uppercase text-[10px] px-2.5 py-1 " + (s.urgency === "High" ? "bg-red-500 text-white hover:bg-red-600" : s.urgency === "Medium" ? "bg-amber-400 text-amber-950 hover:bg-amber-500" : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200")}>
                                                {s.urgency}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-slate-600 font-medium py-4 max-w-sm leading-relaxed">
                                            {s.reason}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
