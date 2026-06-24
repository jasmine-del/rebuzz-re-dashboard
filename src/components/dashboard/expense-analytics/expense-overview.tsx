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
    Percent, Receipt, TrendingDown, PieChart as PieIcon, PackageMinus
} from "lucide-react"
import { expensesData, cashFlowTrend, purchaseReturns } from "@/lib/mock-data"
import { ExpenseBudgetGauges } from "@/components/dashboard/profit/expense-budget-gauges"

export function ExpenseOverview() {
    return (
        <div className="space-y-8">
            {/* 11. Expense Budget Gauges */}
            <div className="grid gap-4 grid-cols-1">
                <ExpenseBudgetGauges />
            </div>

            {/* Expenses KPI cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                    { label: "Total Expenses", value: `$${expensesData.summary.totalExpenses.toLocaleString()}`, icon: Receipt, color: "text-red-600", bg: "bg-red-50" },
                    { label: "Budgeted", value: `$${expensesData.summary.budgeted.toLocaleString()}`, icon: PieIcon, color: "text-slate-600", bg: "bg-slate-100" },
                    { label: "Budget Variance", value: `$${Math.abs(expensesData.summary.variance).toLocaleString()} under`, icon: TrendingDown, color: "text-emerald-600", bg: "bg-emerald-50" },
                    { label: "% of Revenue", value: `${expensesData.summary.percentOfRevenue}%`, icon: Percent, color: "text-purple-600", bg: "bg-purple-50" },
                    { label: "Purchase Returns", value: `$${purchaseReturns.totalValue.toLocaleString()}`, icon: PackageMinus, color: "text-blue-600", bg: "bg-blue-50" },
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

            {/* Cash Flow Trend */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Cash Flow Trend</CardTitle>
                    <CardDescription>Monthly comparison of cash inflows vs outflows</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={cashFlowTrend}>
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false}
                                    tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                    formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`]} />
                                <Legend />
                                <Line type="monotone" dataKey="inflow" name="Cash Inflow" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: "#10b981" }} />
                                <Line type="monotone" dataKey="outflow" name="Cash Outflow" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, fill: "#ef4444" }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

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
