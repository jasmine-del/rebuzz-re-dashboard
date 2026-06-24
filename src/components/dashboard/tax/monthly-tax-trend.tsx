"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { monthlyTaxTrend } from "./data"
import { TrendingUp } from "lucide-react"

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 text-sm min-w-[200px]">
                <p className="font-bold text-slate-800 mb-3 text-base">{label}</p>
                {payload.map((p: any) => (
                    <div key={p.name} className="flex items-center justify-between gap-4 mb-1.5">
                        <span className="flex items-center gap-1.5 text-slate-500 text-xs">
                            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: p.color }} />
                            {p.name}
                        </span>
                        <span className="font-semibold text-slate-800">Rs {Number(p.value).toLocaleString()}</span>
                    </div>
                ))}
            </div>
        )
    }
    return null
}

export function MonthlyTaxTrend() {
    const currentMonth = monthlyTaxTrend[monthlyTaxTrend.length - 1]
    const prevMonth = monthlyTaxTrend[monthlyTaxTrend.length - 2]
    const change = currentMonth.totalBurden - prevMonth.totalBurden
    const changePct = ((change / prevMonth.totalBurden) * 100).toFixed(1)

    return (
        <Card className="shadow-sm border-slate-200 bg-gradient-to-br from-white to-slate-50/50">
            <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-slate-900">
                            <TrendingUp className="w-4 h-4 text-indigo-500" />
                            Monthly Tax Trend
                        </CardTitle>
                        <CardDescription className="mt-1">
                            6-month view of your total tax obligations — track whether your burden is rising or falling
                        </CardDescription>
                    </div>
                    <div className="text-right shrink-0">
                        <p className="text-[11px] text-slate-400 uppercase tracking-wide">vs last month</p>
                        <p className={`text-sm font-bold ${change > 0 ? "text-red-500" : "text-emerald-500"}`}>
                            {change > 0 ? "+" : ""}{changePct}%
                        </p>
                        <p className="text-xs text-slate-500">Rs {Math.abs(change).toLocaleString()}</p>
                    </div>
                </div>

                {/* Plain language explainer */}
                <div className="mt-3 p-3 rounded-xl bg-indigo-50 border border-indigo-100">
                    <p className="text-xs text-indigo-700 leading-relaxed">
                        <span className="font-semibold">What this shows:</span> Your total monthly tax cost across VAT and income tax. A rising trend means your business is growing (more sales = more VAT) — not necessarily a bad thing.
                    </p>
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-[280px] mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={monthlyTaxTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="gradOutput" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="gradInput" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="gradNet" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }} />
                            <Area type="monotone" dataKey="outputVat" name="Output VAT" stroke="#6366f1" strokeWidth={2.5} fill="url(#gradOutput)" dot={false} />
                            <Area type="monotone" dataKey="inputVat" name="Input VAT (Credit)" stroke="#10b981" strokeWidth={2.5} fill="url(#gradInput)" dot={false} />
                            <Area type="monotone" dataKey="netVat" name="Net VAT Payable" stroke="#ef4444" strokeWidth={2} fill="url(#gradNet)" dot={{ r: 4, fill: "#ef4444" }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
