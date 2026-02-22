"use client"

import { useState } from "react"
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, BarChart, Bar, Legend,
    LineChart, Line
} from "recharts"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, CheckCircle2, Info, TrendingUp } from "lucide-react"
import { salesData } from "@/lib/mock-data"

const campaignColors = {
    Pre: "#94a3b8",
    Campaign: "#3b82f6",
    Post: "#8b5cf6",
}

export function SalesPerformanceSection() {
    return (
        <div className="space-y-8">
            {/* ── Revenue by Product ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Revenue vs Profit by Product</CardTitle>
                    <CardDescription>Comparing top-line revenue against net profit per product</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesData.revenueByProduct} barGap={4}>
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                    formatter={(v: number) => [`$${v.toLocaleString()}`, undefined]}
                                />
                                <Legend />
                                <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[5, 5, 0, 0]} />
                                <Bar dataKey="profit" name="Profit" fill="#10b981" radius={[5, 5, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* ── Sales Trend Tabs ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Sales Trends</CardTitle>
                    <CardDescription>Revenue over time – switch between daily, weekly, and monthly views</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="daily">
                        <TabsList className="mb-4">
                            <TabsTrigger value="daily">Daily</TabsTrigger>
                            <TabsTrigger value="weekly">Weekly</TabsTrigger>
                            <TabsTrigger value="monthly">Monthly</TabsTrigger>
                        </TabsList>
                        <TabsContent value="daily">
                            <div className="h-[260px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={salesData.dailyTrend}>
                                        <defs>
                                            <linearGradient id="gDaily" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`} />
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                        <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                            formatter={(v: number) => [`$${v.toLocaleString()}`, "Sales"]} />
                                        <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2.5} fill="url(#gDaily)" dot={{ r: 3, fill: "#3b82f6" }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </TabsContent>
                        <TabsContent value="weekly">
                            <div className="h-[260px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={salesData.weeklyTrend}>
                                        <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                        <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                            formatter={(v: number) => [`$${v.toLocaleString()}`, "Weekly Sales"]} />
                                        <Bar dataKey="sales" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </TabsContent>
                        <TabsContent value="monthly">
                            <div className="h-[260px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={salesData.monthlyTrend}>
                                        <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                        <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                            formatter={(v: number) => [`$${v.toLocaleString()}`, "Monthly Sales"]} />
                                        <Line type="monotone" dataKey="sales" stroke="#ec4899" strokeWidth={2.5} dot={{ r: 4, fill: "#ec4899" }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>

            {/* ── Peak Hours & Peak Days ── */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Peak Hours Analysis</CardTitle>
                        <CardDescription>Average sales by hour of day</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={salesData.peakHoursData}>
                                    <XAxis dataKey="hour" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number, name: string) => [
                                            name === "avgSales" ? `$${v}` : `${v} orders`,
                                            name === "avgSales" ? "Avg Sales" : "Orders"
                                        ]}
                                    />
                                    <Legend />
                                    <Bar dataKey="avgSales" name="Avg Sales ($)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Peak Days Analysis</CardTitle>
                        <CardDescription>Sales by day of week</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={salesData.peakDaysData}>
                                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number, name: string) => [
                                            name === "sales" ? `$${v.toLocaleString()}` : v,
                                            name === "sales" ? "Sales" : "Orders"
                                        ]}
                                    />
                                    <Legend />
                                    <Bar dataKey="sales" name="Sales" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="orders" name="Orders" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Top Selling + Slow Moving ── */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Top Selling Items</CardTitle>
                        <CardDescription>Products contributing most to revenue growth</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead className="text-right">Revenue</TableHead>
                                    <TableHead className="text-right">Growth</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {salesData.topSellingItems.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell><Badge variant="secondary" className="font-normal">{item.category}</Badge></TableCell>
                                        <TableCell className="text-right font-semibold">${item.revenue.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge className={item.growth.startsWith("+")
                                                ? "bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100"
                                                : "bg-red-100 text-red-700 border-none hover:bg-red-100"
                                            }>
                                                {item.growth}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Slow Moving Items</CardTitle>
                            <CardDescription>No sales in 3+ days – action required</CardDescription>
                        </div>
                        <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">Attention</Badge>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead className="text-right">Days Idle</TableHead>
                                    <TableHead className="text-right">Stock</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {salesData.slowMovingItems.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell className="text-right">
                                            <span className={`font-semibold ${item.daysSinceSale >= 5 ? "text-red-600" : "text-amber-600"}`}>
                                                {item.daysSinceSale}d
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-right text-slate-600">{item.stockLevel} units</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* ── Campaign Analysis ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Campaign Analysis</CardTitle>
                    <CardDescription>Sales before, during, and after the latest discount campaign</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData.campaignAnalysis}>
                                <defs>
                                    <linearGradient id="gCampaign" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                    formatter={(v: number) => [`$${v.toLocaleString()}`, "Sales"]} />
                                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2.5} fill="url(#gCampaign)" dot={{ r: 4, fill: "#3b82f6" }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    {/* annotations */}
                    <div className="flex gap-3 mt-4 flex-wrap">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-xs text-slate-600 font-medium">⬅ Pre-campaign</div>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-xs text-blue-700 font-medium">🎯 During campaign (+33%)</div>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 text-xs text-purple-700 font-medium">➡ Post-campaign retention</div>
                    </div>
                </CardContent>
            </Card>

            {/* ── Recommendations ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Recommendations & Alerts</CardTitle>
                    <CardDescription>Auto-generated insights from sales performance analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {salesData.recommendations.map((rec, i) => (
                        <div key={i} className={`flex items-start gap-3 p-4 rounded-xl border ${rec.type === "warning" ? "bg-amber-50/60 border-amber-100" :
                                rec.type === "success" ? "bg-emerald-50/60 border-emerald-100" :
                                    "bg-blue-50/60 border-blue-100"
                            }`}>
                            {rec.type === "warning"
                                ? <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                : rec.type === "success"
                                    ? <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                    : <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                            }
                            <p className="text-sm text-slate-700 leading-relaxed">{rec.message}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
}
