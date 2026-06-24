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
import { AlertTriangle, CheckCircle2, Info, TrendingUp, CalendarDays, Target, ArrowDownRight, ArrowUpRight, TrendingDown, ArrowRight, CloudRain, CloudSun, MapPin, Sparkles, Calendar, Search } from "lucide-react"
import { salesData, timeWiseProductSales } from "@/lib/mock-data"
import { Input } from "@/components/ui/input"

const campaignColors = {
    Pre: "#94a3b8",
    Campaign: "#3b82f6",
    Post: "#8b5cf6",
}

function Sparkline({ data, positive }: { data: number[]; positive: boolean }) {
    if (!data || data.length === 0) return null;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min === 0 ? 1 : max - min;
    const width = 60;
    const height = 18;
    const points = data.map((val, idx) => {
        const x = (idx / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${x},${y}`;
    }).join(" ");

    return (
        <svg width={width} height={height} className="overflow-visible inline-block">
            <polyline
                fill="none"
                stroke={positive ? "#10b981" : "#ef4444"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
            />
        </svg>
    );
}

export function SalesPerformanceSection() {
    const [productSearch, setProductSearch] = useState("")
    
    const filteredTopItems = salesData.topSellingItems.filter(item => 
        item.name.toLowerCase().includes(productSearch.toLowerCase()) || 
        item.category.toLowerCase().includes(productSearch.toLowerCase())
    )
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
                                    formatter={(v: any) => [`$${v.toLocaleString()}`, undefined]}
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
                                            formatter={(v: any) => [`$${v.toLocaleString()}`, "Sales"]} />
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
                                            formatter={(v: any) => [`$${v.toLocaleString()}`, "Weekly Sales"]} />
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
                                            formatter={(v: any) => [`$${v.toLocaleString()}`, "Monthly Sales"]} />
                                        <Line type="monotone" dataKey="sales" stroke="#ec4899" strokeWidth={2.5} dot={{ r: 4, fill: "#ec4899" }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>

            {/* ── Forecast & Target ── */}
            {/* ── Forecast & Target ── */}
            <div className="grid gap-4 lg:grid-cols-2">
                {/* ── Sales Forecast Card ── */}
                <Card className="shadow-sm bg-gradient-to-br from-indigo-50/40 via-white to-white border-indigo-100/60 overflow-hidden relative group hover:shadow-md transition-all duration-300">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-100/30 to-transparent rounded-bl-full pointer-events-none" />
                    <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                            <div className="space-y-1">
                                <CardTitle className="flex items-center gap-2 text-indigo-900">
                                    <Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" /> What&apos;s Coming Forecast
                                </CardTitle>
                                <CardDescription className="text-indigo-950/60">AI-driven predictive demand metrics</CardDescription>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">Confidence</span>
                                {(() => {
                                    const conf = salesData.forecast.tomorrow.confidence;
                                    if (conf === "High confidence") {
                                        return <Badge className="bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-[10px] font-semibold">High Confidence</Badge>;
                                    } else if (conf === "Likely") {
                                        return <Badge className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 text-[10px] font-semibold">Likely</Badge>;
                                    } else {
                                        return <Badge className="bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 text-[10px] font-semibold">Rough Estimate</Badge>;
                                    }
                                })()}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 bg-indigo-50/30 p-3.5 rounded-xl border border-indigo-100/50">
                            <div className="space-y-1">
                                <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">Tomorrow&apos;s Forecast</span>
                                <div className="text-2xl font-black text-indigo-950">${salesData.forecast.tomorrow.estimated.toLocaleString()}</div>
                                <p className="text-[10px] text-slate-400 font-medium">Base baseline: ${salesData.forecast.tomorrow.base.toLocaleString()}</p>
                            </div>
                            <div className="space-y-1 pl-4 border-l border-indigo-100/60">
                                <span className="text-[10px] font-bold uppercase text-indigo-400 tracking-wider">Weekly Projection</span>
                                <div className="text-2xl font-black text-indigo-950">${salesData.forecast.thisWeek.estimated.toLocaleString()}</div>
                                <p className="text-[10px] text-slate-400 font-medium">Base baseline: ${salesData.forecast.thisWeek.base.toLocaleString()}</p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">Key Forecast Drivers</span>
                            <div className="grid gap-2">
                                {salesData.forecast.tomorrow.factors.map((factor, idx) => {
                                    const getIcon = () => {
                                        if (factor.type === "weather") return <CloudSun className="h-4 w-4 text-sky-500 shrink-0" />;
                                        if (factor.type === "event") return <MapPin className="h-4 w-4 text-rose-500 shrink-0" />;
                                        return <TrendingUp className="h-4 w-4 text-emerald-500 shrink-0" />;
                                    };
                                    return (
                                        <div key={idx} className="flex items-start justify-between p-2.5 rounded-lg bg-white border border-slate-100 hover:border-indigo-100 transition-colors shadow-2xs">
                                            <div className="flex gap-2">
                                                {getIcon()}
                                                <div className="space-y-0.5">
                                                    <p className="text-xs font-semibold text-slate-800 leading-none">{factor.label}</p>
                                                    <p className="text-[10px] text-slate-400 font-medium leading-normal">{factor.desc}</p>
                                                </div>
                                            </div>
                                            <Badge variant="secondary" className={`text-[10px] font-bold ${factor.effect.startsWith("+") ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                                                {factor.effect}
                                            </Badge>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="pt-2 flex items-center justify-between text-xs text-indigo-900/80 bg-indigo-50/20 p-2.5 rounded-lg border border-indigo-100/30">
                            <span className="flex items-center gap-1 font-medium"><Calendar className="h-3.5 w-3.5 text-indigo-500" /> Weekly outlook:</span>
                            <span className="font-bold">This week likely lands around <span className="text-indigo-700 font-black">${salesData.forecast.thisWeek.estimated.toLocaleString()}</span></span>
                        </div>
                    </CardContent>
                </Card>

                {/* ── Target Tracker Card ── */}
                <Card className="shadow-sm hover:shadow-md transition-all duration-300">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-slate-500" /> Target Tracker
                        </CardTitle>
                        <CardDescription>Monitor Daily, Weekly, and Monthly sales progress against goals</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="weekly" className="w-full">
                            <TabsList className="grid w-full grid-cols-3 mb-4 bg-slate-100/80 p-0.5 rounded-lg">
                                <TabsTrigger value="daily" className="text-xs font-semibold rounded-md py-1.5 data-[state=active]:bg-white data-[state=active]:shadow-xs">Daily</TabsTrigger>
                                <TabsTrigger value="weekly" className="text-xs font-semibold rounded-md py-1.5 data-[state=active]:bg-white data-[state=active]:shadow-xs">Weekly</TabsTrigger>
                                <TabsTrigger value="monthly" className="text-xs font-semibold rounded-md py-1.5 data-[state=active]:bg-white data-[state=active]:shadow-xs">Monthly</TabsTrigger>
                            </TabsList>
                            {(["daily", "weekly", "monthly"] as const).map((key) => {
                                const goal = salesData.targetProgress[key];
                                const percent = (goal.current / goal.target) * 100;
                                const roundedPercent = percent.toFixed(1);

                                // Dynamic styling & status indicators
                                let colorClass = "bg-rose-500 shadow-rose-100";
                                let textClass = "text-rose-700 bg-rose-50 border-rose-100";
                                let statusLabel = "Behind Target";

                                if (percent >= 95) {
                                    colorClass = "bg-emerald-500 shadow-emerald-100";
                                    textClass = "text-emerald-700 bg-emerald-50 border-emerald-100";
                                    statusLabel = "On Track";
                                } else if (percent >= 75) {
                                    colorClass = "bg-amber-500 shadow-amber-100";
                                    textClass = "text-amber-700 bg-amber-50 border-amber-100";
                                    statusLabel = "Close to Goal";
                                }

                                return (
                                    <TabsContent value={key} key={key} className="space-y-4 outline-none">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{goal.label} ({goal.period})</span>
                                                <div className="text-3xl font-black text-slate-900 mt-1">${goal.current.toLocaleString()}</div>
                                            </div>
                                            <Badge className={`border px-2.5 py-1 text-xs font-semibold ${textClass} hover:bg-transparent`}>
                                                {statusLabel}
                                            </Badge>
                                        </div>

                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-xs font-bold text-slate-500">
                                                <span>{roundedPercent}% achieved</span>
                                                <span>Goal: ${goal.target.toLocaleString()}</span>
                                            </div>
                                            <div className="h-3.5 w-full bg-slate-100/80 rounded-full overflow-hidden p-0.5 border border-slate-200/50">
                                                <div
                                                    className={`h-full rounded-full transition-all duration-1000 ${colorClass}`}
                                                    style={{ width: `${Math.min(100, percent)}%` }}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-center text-xs font-medium text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                            <span>
                                                {percent >= 100 
                                                    ? "Target surpassed! 🎉" 
                                                    : `$${(goal.target - goal.current).toLocaleString()} remaining to hit target`
                                                }
                                            </span>
                                            <span className="font-bold text-slate-700">
                                                ${goal.current.toLocaleString()} of ${goal.target.toLocaleString()}
                                            </span>
                                        </div>
                                    </TabsContent>
                                );
                            })}
                        </Tabs>
                    </CardContent>
                </Card>
            </div>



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
                                        formatter={(v: any, name: any) => [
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
                                        formatter={(v: any, name: any) => [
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
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <div>
                            <CardTitle>Top Selling Items</CardTitle>
                            <CardDescription>Products contributing most to revenue growth</CardDescription>
                        </div>
                        <div className="relative w-48">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input 
                                placeholder="Search products..." 
                                className="pl-8 h-8 text-xs" 
                                value={productSearch}
                                onChange={(e) => setProductSearch(e.target.value)}
                            />
                        </div>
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
                                {filteredTopItems.length > 0 ? filteredTopItems.map((item) => (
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
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-24 text-center text-slate-500">No products found matching "{productSearch}"</TableCell>
                                    </TableRow>
                                )}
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

            {/* ── Time-Wise Product Analysis ── */}
            <Card className="shadow-sm border-blue-100">
                <CardHeader>
                    <CardTitle className="text-blue-900">Time-Wise Product Analysis</CardTitle>
                    <CardDescription>Top performing products specific to times of day</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {timeWiseProductSales.map((item, idx) => (
                            <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-sm transition-all duration-200">
                                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{item.time}</div>
                                <div className="font-bold text-slate-800 mb-1">{item.product}</div>
                                <div className="flex items-center justify-between text-sm mt-3">
                                    <span className="text-slate-500">{item.volume} units</span>
                                    <span className="font-semibold text-emerald-600">${item.revenue}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* ── Campaign & Price Impact Analysis ── */}
            <div className="grid gap-4 lg:grid-cols-2">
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
                                        formatter={(v: any) => [`$${v.toLocaleString()}`, "Sales"]} />
                                    <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2.5} fill="url(#gCampaign)" dot={{ r: 4, fill: "#3b82f6" }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        {/* annotations */}
                        <div className="flex gap-3 mt-4 flex-wrap">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-xs text-slate-600 font-medium">⬅ Pre-campaign</div>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-xs text-blue-700 font-medium">🎯 During (+33%)</div>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 text-xs text-purple-700 font-medium">➡ Post-campaign</div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm hover:shadow-md transition-all duration-300">
                    <CardHeader>
                        <CardTitle>Price Change Impact</CardTitle>
                        <CardDescription>Before vs after analysis of recent menu price updates</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="text-xs font-bold text-slate-500">Item</TableHead>
                                    <TableHead className="text-xs font-bold text-slate-500">Price Update</TableHead>
                                    <TableHead className="text-xs font-bold text-slate-500 whitespace-nowrap">Weekly Rev Impact</TableHead>
                                    <TableHead className="text-xs font-bold text-slate-500 whitespace-nowrap">Volume Trend</TableHead>
                                    <TableHead className="text-right text-xs font-bold text-slate-500 whitespace-nowrap">Volume Δ</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {salesData.priceImpact.map((item, idx) => (
                                    <TableRow key={idx} className="hover:bg-slate-50/50 transition-colors">
                                        <TableCell>
                                            <div className="font-semibold text-slate-800">{item.item}</div>
                                            <div className="text-[10px] text-slate-400">Updated {item.date}</div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                                <span className="line-through text-slate-400 font-normal">${item.oldPrice.toFixed(2)}</span>
                                                <ArrowRight className="h-3 w-3 text-slate-400 shrink-0" />
                                                <span className="font-bold text-slate-900 bg-slate-100/80 px-1.5 py-0.5 rounded">${item.newPrice.toFixed(2)}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge className={`border-none font-bold ${item.revenueChange > 0 ? "bg-emerald-500 hover:bg-emerald-600" : item.revenueChange < 0 ? "bg-red-500 hover:bg-red-600" : "bg-slate-500 hover:bg-slate-600"}`}>
                                                {item.weeklyRevenueDelta}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="align-middle">
                                            <div className="flex items-center gap-2 h-full">
                                                <Sparkline data={item.volumeHistory} positive={item.volumeChange >= 0} />
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant="outline" className={`border-none font-bold ${item.volumeChange > 0 ? "text-emerald-700 bg-emerald-50" : item.volumeChange < 0 ? "text-rose-700 bg-rose-50" : "text-slate-600 bg-slate-50"}`}>
                                                {item.volumeChange > 0 ? <TrendingUp className="h-3 w-3 mr-1 inline shrink-0" /> : item.volumeChange < 0 ? <TrendingDown className="h-3 w-3 mr-1 inline shrink-0" /> : null}
                                                {item.volumeChange > 0 ? "+" : ""}{item.volumeChange}%
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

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
