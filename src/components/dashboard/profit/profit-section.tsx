"use client"

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, LineChart, Line, Legend,
    PieChart, Pie, Cell
} from "recharts"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
    Percent, Receipt, TrendingDown, PieChart as PieIcon
} from "lucide-react"
import { profitData, expensesData } from "@/lib/mock-data"

// Import all the new advanced widgets
import { SmartKPIs } from "./smart-kpis"
import { ProfitWaterfall } from "./profit-waterfall"
import { ProfitVarianceBridge } from "./profit-variance-bridge"
import { RevenueCostSankey } from "./revenue-cost-sankey"
import { MenuEngineeringMatrix } from "./menu-engineering-matrix"
import { MarginProfitTrend } from "./margin-profit-trend"
import { PrimeCostTracker } from "./prime-cost-tracker"
import { BreakEvenCard } from "./break-even-card"
import { UnitEconomicsCards } from "./unit-economics-cards"
import { DayTimeHeatmap } from "./day-time-heatmap"
import { ExpenseBudgetGauges } from "./expense-budget-gauges"
import { RefundBreakdownDonut } from "./refund-breakdown-donut"
import { WhatIfScenario } from "./what-if-scenario"

export function ProfitSection() {
    return (
        <div className="space-y-8">
            {/* 1. Smart KPIs */}
            <SmartKPIs />

            {/* 2 & 3. Waterfalls: Gross -> Net and Variance */}
            <div className="grid gap-4 lg:grid-cols-2">
                <ProfitWaterfall />
                <ProfitVarianceBridge />
            </div>

            {/* 4. Sankey Flow */}
            <div className="grid gap-4 grid-cols-1">
                <RevenueCostSankey />
            </div>

            {/* 5 & 6. Matrix & Trend */}
            <div className="grid gap-4 lg:grid-cols-2">
                <MenuEngineeringMatrix />
                <MarginProfitTrend />
            </div>

            {/* 7, 8, 9. Prime Cost, Break-even, Unit Economics */}
            <div className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-1 flex flex-col gap-4">
                    <PrimeCostTracker />
                    <UnitEconomicsCards />
                </div>
                <div className="lg:col-span-2">
                    <BreakEvenCard />
                    <div className="mt-4">
                        <DayTimeHeatmap />
                    </div>
                </div>
            </div>

            {/* 11. Expense Budget Gauges */}
            <div className="grid gap-4 grid-cols-1">
                <ExpenseBudgetGauges />
            </div>

            {/* 12 & 13. Refund Donut and What-If Panel */}
            <div className="grid gap-4 lg:grid-cols-2">
                <RefundBreakdownDonut />
                <WhatIfScenario />
            </div>

            {/* ━━ EXISTING INTACT COMPONENTS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
            <div className="flex items-center gap-3 pt-8 pb-4">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 px-4">Legacy & Detailed Reports</span>
                <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                {/* ── Gross vs Net over time ── */}
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Gross vs Net Profit Trend</CardTitle>
                        <CardDescription>Monthly comparison of revenue and net profit</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={profitData.grossVsNet}>
                                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false}
                                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`]} />
                                    <Legend />
                                    <Line type="monotone" dataKey="gross" name="Gross Revenue" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4, fill: "#3b82f6" }} />
                                    <Line type="monotone" dataKey="net" name="Net Profit" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, fill: "#10b981" }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* ── Profit by Category ── */}
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Gross vs Net Profit by Category</CardTitle>
                        <CardDescription>Operating margin breakdown per product category</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={profitData.byCategory}>
                                    <XAxis dataKey="item" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false}
                                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`]} />
                                    <Legend />
                                    <Bar dataKey="gross" name="Gross" fill="#94a3b8" radius={[5, 5, 0, 0]} />
                                    <Bar dataKey="cogs" name="COGS" fill="#f87171" radius={[5, 5, 0, 0]} />
                                    <Bar dataKey="net" name="Net Profit" fill="#3b82f6" radius={[5, 5, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                {/* ── Profit per product ── */}
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Profit per Product</CardTitle>
                        <CardDescription>Revenue, cost, and margin for top-selling items</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead className="text-right">Revenue</TableHead>
                                    <TableHead className="text-right">COGS</TableHead>
                                    <TableHead className="text-right">Profit</TableHead>
                                    <TableHead className="text-right">Margin</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {profitData.byProduct.map((p) => (
                                    <TableRow key={p.name}>
                                        <TableCell className="font-medium text-sm">{p.name}</TableCell>
                                        <TableCell className="text-right text-sm">${p.revenue.toLocaleString()}</TableCell>
                                        <TableCell className="text-right text-sm text-red-500">-${p.cogs.toLocaleString()}</TableCell>
                                        <TableCell className="text-right font-bold text-emerald-700">${p.profit.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${p.margin}%` }} />
                                                </div>
                                                <span className={`text-xs font-semibold ${p.margin >= 65 ? "text-emerald-600" : p.margin >= 55 ? "text-blue-600" : "text-amber-600"}`}>
                                                    {p.margin}%
                                                </span>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* ── Refund Analysis ── */}
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Refund Analysis</CardTitle>
                        <CardDescription>Primary reasons for customer refunds this period</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Reason</TableHead>
                                    <TableHead className="text-right">Count</TableHead>
                                    <TableHead className="text-right">Value Lost</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {profitData.refundReasons.map((r) => (
                                    <TableRow key={r.reason}>
                                        <TableCell className="font-medium">{r.reason}</TableCell>
                                        <TableCell className="text-right font-medium">{r.count}</TableCell>
                                        <TableCell className="text-right font-bold text-red-600">-${r.value}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        <div className="mt-6 p-4 rounded-xl bg-slate-900 text-white">
                            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                <Percent className="h-4 w-4 text-blue-400" />
                                Profitability Insight
                            </h4>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Coffee has the highest net margin at <strong className="text-white">70%</strong>.
                                Food items experience <strong className="text-white">~15% wastage</strong>, reducing net profit by est. $1,200 this month.
                                Consider adjusting food portion sizing to improve cost efficiency.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ━━ EXPENSES BREAKDOWN ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
            <div className="flex items-center gap-3 pt-2">
                <div className="h-px flex-1 bg-slate-100" />
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 px-2">Expenses Breakdown</span>
                <div className="h-px flex-1 bg-slate-100" />
            </div>

            {/* Expenses KPI cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: "Total Expenses", value: `$${expensesData.summary.totalExpenses.toLocaleString()}`, icon: Receipt, color: "text-red-600", bg: "bg-red-50" },
                    { label: "Budgeted", value: `$${expensesData.summary.budgeted.toLocaleString()}`, icon: PieIcon, color: "text-slate-600", bg: "bg-slate-100" },
                    { label: "Budget Variance", value: `$${Math.abs(expensesData.summary.variance).toLocaleString()} under`, icon: TrendingDown, color: "text-emerald-600", bg: "bg-emerald-50" },
                    { label: "% of Revenue", value: `${expensesData.summary.percentOfRevenue}%`, icon: Percent, color: "text-purple-600", bg: "bg-purple-50" },
                ].map(({ label, value, icon: Icon, color, bg }) => (
                    <Card key={label} className="hover:shadow-md transition-all border-slate-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-slate-600">{label}</CardTitle>
                            <div className={`p-1.5 rounded-lg ${bg}`}><Icon className={`h-4 w-4 ${color}`} /></div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold text-slate-900">{value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Expenses Pie + Budget vs Actual table */}
            <div className="grid gap-4 lg:grid-cols-7">
                <Card className="col-span-3 shadow-sm">
                    <CardHeader>
                        <CardTitle>Expenses by Category</CardTitle>
                        <CardDescription>Share of total expenses this month</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={expensesData.pieData} cx="50%" cy="50%"
                                        innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                                        {expensesData.byCategory.map((c, i) => (
                                            <Cell key={i} fill={c.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`]} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2 justify-center">
                            {expensesData.byCategory.map((c) => (
                                <div key={c.category} className="flex items-center gap-1.5 text-xs text-slate-600">
                                    <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: c.color }} />
                                    {c.category}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-4 shadow-sm">
                    <CardHeader>
                        <CardTitle>Budget vs Actual</CardTitle>
                        <CardDescription>Spending vs planned budget per category</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Category</TableHead>
                                    <TableHead className="text-right">Actual</TableHead>
                                    <TableHead className="text-right">Budget</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {expensesData.byCategory.map((c) => {
                                    const over = c.amount > c.budget
                                    const pct = Math.round((c.amount / c.budget) * 100)
                                    return (
                                        <TableRow key={c.category}>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: c.color }} />
                                                    <span className="font-medium text-sm">{c.category}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right font-semibold">${c.amount.toLocaleString()}</TableCell>
                                            <TableCell className="text-right text-slate-500">${c.budget.toLocaleString()}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full"
                                                            style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: over ? "#ef4444" : c.color }} />
                                                    </div>
                                                    <Badge className={
                                                        over
                                                            ? "bg-red-100 text-red-800 border-none hover:bg-red-100 text-[10px]"
                                                            : pct >= 90
                                                                ? "bg-amber-100 text-amber-800 border-none hover:bg-amber-100 text-[10px]"
                                                                : "bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100 text-[10px]"
                                                    }>{pct}%</Badge>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* Monthly Expenses Stacked Bar */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Monthly Expense Trend by Category</CardTitle>
                    <CardDescription>Stacked breakdown of expenses over the last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={expensesData.monthlyTrend}>
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false}
                                    tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                    formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`]} />
                                <Legend />
                                <Bar dataKey="labor" name="Labor" fill="#3b82f6" stackId="a" />
                                <Bar dataKey="cogs" name="COGS" fill="#8b5cf6" stackId="a" />
                                <Bar dataKey="rent" name="Rent" fill="#ec4899" stackId="a" />
                                <Bar dataKey="utilities" name="Utilities" fill="#f59e0b" stackId="a" />
                                <Bar dataKey="marketing" name="Marketing" fill="#10b981" stackId="a" />
                                <Bar dataKey="supplies" name="Supplies" fill="#06b6d4" stackId="a" />
                                <Bar dataKey="maintenance" name="Maintenance" fill="#6366f1" stackId="a" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
