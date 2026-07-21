"use client"

import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Legend, BarChart, Bar
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Target, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { growthData } from "@/lib/mock-data"

export function GrowthTracker() {
    const upKpis = growthData.kpis.filter(k => k.trend === "up")
    const downKpis = growthData.kpis.filter(k => k.trend === "down")

    return (
        <div className="space-y-6">
            {/* ── KPI Growth Chips ── */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {growthData.kpis.map((kpi) => {
                    const isUp = kpi.trend === "up"
                    // special case: for refund rate, trending down in rate is good
                    const isPositive = kpi.label === "Profit Margin"
                        ? isUp  // up means margin grew = good
                        : kpi.label === "Refund Rate"
                            ? !isUp // down refund rate = good
                            : isUp

                    return (
                        <Card key={kpi.label} className={`border ${isPositive ? "border-emerald-100 bg-emerald-50/20" : "border-red-100 bg-red-50/20"} hover:shadow-md transition-all`}>
                            <CardContent className="pt-4 pb-3 px-4">
                                <div className="flex items-start justify-between mb-2">
                                    <p className="text-xs font-medium text-slate-500 leading-tight">{kpi.label}</p>
                                    <div className={`p-1.5 rounded-lg ${isPositive ? "bg-emerald-100" : "bg-red-100"}`}>
                                        {isUp
                                            ? <TrendingUp className={`h-3.5 w-3.5 ${isPositive ? "text-emerald-600" : "text-red-500"}`} />
                                            : <TrendingDown className={`h-3.5 w-3.5 ${isPositive ? "text-emerald-600" : "text-red-500"}`} />
                                        }
                                    </div>
                                </div>
                                <div className="flex items-end justify-between">
                                    <div>
                                        <div className="text-xl font-bold text-slate-900">{kpi.curr}</div>
                                        <div className="text-xs text-slate-400 mt-0.5">prev: {kpi.prev}</div>
                                    </div>
                                    <Badge className={`${isPositive
                                        ? "bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100"
                                        : "bg-red-100 text-red-700 border-none hover:bg-red-100"} text-xs font-bold px-2 gap-0.5`}>
                                        {isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                                        {kpi.value}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            {/* ── Target vs Actual + YoY ── */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="shadow-sm">
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-blue-500" />
                            <CardTitle>Target vs Actual Revenue</CardTitle>
                        </div>
                        <CardDescription>Monthly performance against set targets</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[260px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={growthData.targetVsActual}>
                                    <defs>
                                        <linearGradient id="gActual" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="gTarget" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#e2e8f0" stopOpacity={0.6} />
                                            <stop offset="95%" stopColor="#e2e8f0" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false}
                                        tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`]} />
                                    <Legend />
                                    <Area type="monotone" dataKey="target" name="Target" stroke="#cbd5e1"
                                        strokeWidth={2} strokeDasharray="5 3" fill="url(#gTarget)" dot={false} />
                                    <Area type="monotone" dataKey="actual" name="Actual" stroke="#3b82f6"
                                        strokeWidth={2.5} fill="url(#gActual)" dot={{ r: 4, fill: "#3b82f6" }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Year-over-Year Revenue</CardTitle>
                        <CardDescription>This year vs last year — monthly comparison</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[260px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={growthData.yoyComparison} barGap={4}>
                                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false}
                                        tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`]} />
                                    <Legend />
                                    <Bar dataKey="lastYear" name="Last Year" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="thisYear" name="This Year" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Category Growth Bars ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Growth by Category</CardTitle>
                    <CardDescription>Month-over-month revenue growth per product category</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {growthData.categoryGrowth.map((c) => {
                            const isPositive = c.growth >= 0
                            const pct = Math.abs(c.growth)
                            const barWidth = `${Math.min(pct * 4, 100)}%`
                            return (
                                <div key={c.category}>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-sm font-medium text-slate-700">{c.category}</span>
                                        <span className={`flex items-center text-sm font-bold ${isPositive ? "text-emerald-600" : "text-red-500"}`}>
                                            {isPositive ? <ArrowUpRight className="h-4 w-4 mr-0.5" /> : <ArrowDownRight className="h-4 w-4 mr-0.5" />}
                                            {c.growth > 0 ? "+" : ""}{c.growth}%
                                        </span>
                                    </div>
                                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full transition-all duration-700 ${isPositive ? "bg-emerald-500" : "bg-red-400"}`}
                                            style={{ width: barWidth }} />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
