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
import { TrendingDown, TrendingUp, Lightbulb, Calendar, Sparkles, ChefHat, ArrowRight, Star, Flame } from "lucide-react"
import { inventoryData } from "@/lib/mock-data"

type TimeRange = "today" | "week" | "month"
const RANGE_LABELS: Record<TimeRange, string> = { today: "Today", week: "This Week", month: "This Month" }

// ── Bakery / food ITEMS the cafe sells (not ingredients) ──────────────────────
const BAKERY_ITEMS_SALES: Record<TimeRange, { item: string; category: string; sold: number; velocity: "Fast" | "Normal" | "Slow"; trend: string }[]> = {
    today: [
        { item: "Almond Croissant", category: "Bakery", sold: 48, velocity: "Fast", trend: "+22%" },
        { item: "Blueberry Muffin", category: "Bakery", sold: 36, velocity: "Fast", trend: "+14%" },
        { item: "Avocado Toast", category: "Food", sold: 28, velocity: "Normal", trend: "+5%" },
        { item: "Banana Bread", category: "Bakery", sold: 22, velocity: "Normal", trend: "0%" },
        { item: "Gluten-Free Brownie", category: "Bakery", sold: 8, velocity: "Slow", trend: "-8%" },
        { item: "Herbal Tea Scone", category: "Bakery", sold: 5, velocity: "Slow", trend: "-12%" },
    ],
    week: [
        { item: "Almond Croissant", category: "Bakery", sold: 312, velocity: "Fast", trend: "+18%" },
        { item: "Blueberry Muffin", category: "Bakery", sold: 248, velocity: "Fast", trend: "+11%" },
        { item: "Avocado Toast", category: "Food", sold: 194, velocity: "Normal", trend: "+4%" },
        { item: "Banana Bread", category: "Bakery", sold: 156, velocity: "Normal", trend: "-2%" },
        { item: "Gluten-Free Brownie", category: "Bakery", sold: 55, velocity: "Slow", trend: "-9%" },
        { item: "Herbal Tea Scone", category: "Bakery", sold: 34, velocity: "Slow", trend: "-15%" },
    ],
    month: [
        { item: "Almond Croissant", category: "Bakery", sold: 1280, velocity: "Fast", trend: "+24%" },
        { item: "Blueberry Muffin", category: "Bakery", sold: 1040, velocity: "Fast", trend: "+16%" },
        { item: "Avocado Toast", category: "Food", sold: 820, velocity: "Normal", trend: "+6%" },
        { item: "Banana Bread", category: "Bakery", sold: 660, velocity: "Normal", trend: "-1%" },
        { item: "Gluten-Free Brownie", category: "Bakery", sold: 230, velocity: "Slow", trend: "-10%" },
        { item: "Herbal Tea Scone", category: "Bakery", sold: 145, velocity: "Slow", trend: "-18%" },
    ],
}

// ── Menu suggestions derived from best-selling bakery items ──────────────────
const MENU_SUGGESTIONS = [
    {
        trigger: "Almond Croissant",
        idea: "Almond Croissant French Toast",
        reasoning: "Your Almond Croissants are flying off the shelves! 🔥 Use day-old ones to make a premium French Toast bake — same ingredients, higher margin, and a hot new menu item. Could sell for $9–11 with barely any extra cost.",
        estimatedRevenue: "+$340/wk",
        difficulty: "Easy",
        ingredients: ["Day-old Almond Croissants", "Eggs", "Milk", "Vanilla extract"],
        confidence: 94,
        emoji: "🥐",
    },
    {
        trigger: "Blueberry Muffin",
        idea: "Blueberry Muffin Smoothie Bowl",
        reasoning: "Blueberry Muffins are a bestseller and smoothie bowls are trending. Crumble a muffin on top of a blueberry-acai base — it's a shareable, Instagram-worthy item that uses the same bake you already do.",
        estimatedRevenue: "+$210/wk",
        difficulty: "Easy",
        ingredients: ["Blueberry Muffin crumble", "Acai base", "Fresh blueberries", "Honey"],
        confidence: 87,
        emoji: "🫐",
    },
    {
        trigger: "Avocado Toast",
        idea: "Smashed Avocado Breakfast Wrap",
        reasoning: "Avocado Toast is your top food seller. Wrap that same filling in a warm tortilla with a soft-boiled egg — a handheld version for grab-and-go customers who love the taste but are in a rush.",
        estimatedRevenue: "+$180/wk",
        difficulty: "Medium",
        ingredients: ["Avocado spread", "Tortilla wrap", "Egg", "Chilli flakes", "Lemon"],
        confidence: 81,
        emoji: "🥑",
    },
]

const VELOCITY_COLOR: Record<string, string> = {
    Fast: "#10b981",
    Normal: "#3b82f6",
    Slow: "#f59e0b",
}

const movementByRange: Record<TimeRange, typeof inventoryData.movementChart> = {
    today: inventoryData.movementChart,
    week: inventoryData.movementChart.map(i => ({ ...i, sales: Math.round(i.sales * 7) })),
    month: inventoryData.movementChart.map(i => ({ ...i, sales: Math.round(i.sales * 30) })),
}

export function InventorySection() {
    const [range, setRange] = useState<TimeRange>("today")
    const movementChart = useMemo(() => movementByRange[range], [range])
    const bakeryItems = useMemo(() => BAKERY_ITEMS_SALES[range], [range])
    const fastItems = bakeryItems.filter(i => i.velocity === "Fast")
    const slowItems = bakeryItems.filter(i => i.velocity === "Slow")

    return (
        <div className="space-y-8">
            {/* ── Time Range Selector ── */}
            <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span className="text-sm text-slate-500 font-medium mr-1">Time Range:</span>
                <div className="flex rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                    {(["today", "week", "month"] as TimeRange[]).map((r) => (
                        <button
                            key={r}
                            onClick={() => setRange(r)}
                            className={`px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                                range === r ? "bg-blue-600 text-white shadow-inner" : "bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                        >
                            {RANGE_LABELS[r]}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Fast vs Slow Moving Bakery Items ── */}
            <div className="grid gap-4 lg:grid-cols-2">
                {/* Fast Movers */}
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

                {/* Slow Movers */}
                <Card className="shadow-sm border-amber-100 bg-amber-50/20">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-amber-800">
                            <TrendingDown className="h-5 w-5 text-amber-500" /> Slow Moving Items
                        </CardTitle>
                        <CardDescription>These need attention — consider a promo or recipe change</CardDescription>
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

            {/* ── AI Menu Suggestions ── */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow">
                        <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">AI Menu Suggestions</h3>
                        <p className="text-xs text-slate-400">Based on your best-selling items — new ideas using what you already have</p>
                    </div>
                </div>
                <div className="grid gap-4 lg:grid-cols-3">
                    {MENU_SUGGESTIONS.map((suggestion, idx) => (
                        <Card key={idx} className="shadow-sm border-violet-100 overflow-hidden hover:shadow-md hover:scale-[1.01] transition-all">
                            <div className="h-1 w-full bg-gradient-to-r from-violet-400 to-purple-500" />
                            <CardHeader className="pb-2">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <div className="text-2xl mb-1">{suggestion.emoji}</div>
                                        <CardTitle className="text-base leading-tight">{suggestion.idea}</CardTitle>
                                    </div>
                                    <Badge className="bg-violet-100 text-violet-700 border-none text-[10px] shrink-0 mt-1">
                                        {suggestion.confidence}% match
                                    </Badge>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                    <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100 text-[10px]">
                                        {suggestion.estimatedRevenue}
                                    </Badge>
                                    <Badge variant="outline" className="text-[10px] text-slate-500">
                                        {suggestion.difficulty}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <p className="text-xs text-slate-600 leading-relaxed">{suggestion.reasoning}</p>
                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <ChefHat className="h-3.5 w-3.5 text-slate-400" />
                                        <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Uses these ingredients</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1">
                                        {suggestion.ingredients.map(ing => (
                                            <span key={ing} className="text-[10px] bg-white border border-slate-200 rounded-md px-1.5 py-0.5 text-slate-600">
                                                {ing}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-violet-600 font-semibold">
                                    <ArrowRight className="h-3 w-3" />
                                    Triggered by: {suggestion.trigger} demand spike
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* ── Restocking Suggestions Table ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Predictive Restocking Suggestions</CardTitle>
                    <CardDescription>AI-driven restock recommendations based on current velocity &amp; demand trends</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Item</TableHead>
                                <TableHead className="text-right">Suggested Restock</TableHead>
                                <TableHead>Priority</TableHead>
                                <TableHead>Reason</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {inventoryData.restockSuggestions.map((s) => (
                                <TableRow key={s.item}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className={`p-1.5 rounded-lg ${s.urgency === "High" ? "bg-red-100" : s.urgency === "Medium" ? "bg-blue-100" : "bg-slate-100"}`}>
                                                <Lightbulb className={`h-3.5 w-3.5 ${s.urgency === "High" ? "text-red-600" : s.urgency === "Medium" ? "text-blue-600" : "text-slate-500"}`} />
                                            </div>
                                            <span className="font-medium">{s.item}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-bold text-slate-900">+{s.suggested} units</TableCell>
                                    <TableCell>
                                        <Badge className={
                                            s.urgency === "High" ? "bg-red-100 text-red-800 border-none hover:bg-red-100" :
                                            s.urgency === "Medium" ? "bg-blue-100 text-blue-800 border-none hover:bg-blue-100" :
                                            "bg-slate-100 text-slate-600 border-none hover:bg-slate-100"
                                        }>{s.urgency}</Badge>
                                    </TableCell>
                                    <TableCell className="text-sm text-slate-500 italic">{s.reason}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* ── Stock Movement Chart ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Stock Movement Chart</CardTitle>
                    <CardDescription>Units sold per product – fast vs slow movers ({RANGE_LABELS[range]})</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={bakeryItems.map(i => ({ item: i.item.split(" ").slice(0, 2).join(" "), sales: i.sold }))}
                                layout="vertical"
                                barSize={20}
                            >
                                <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis type="category" dataKey="item" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={110} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                <Bar dataKey="sales" name="Units Sold" radius={[0, 6, 6, 0]}>
                                    {bakeryItems.map((entry, i) => (
                                        <Cell key={i} fill={VELOCITY_COLOR[entry.velocity]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-3 justify-center">
                        {Object.entries(VELOCITY_COLOR).map(([label, color]) => (
                            <div key={label} className="flex items-center gap-1.5 text-xs text-slate-500">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                                {label} Moving
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
