"use client"

import { useState, useMemo } from "react"
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, LineChart, Line,
    PieChart, Pie, Cell, Legend, AreaChart, Area
} from "recharts"
import {
    TrendingUp, ArrowUpRight, DollarSign,
    ShoppingBag, Package, CreditCard, User,
    Trophy, Clock, AlertTriangle, CheckCircle2,
    Info, ChevronRight, ArrowRight, Star, Flame, Pencil, Check, CalendarIcon
} from "lucide-react"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { overviewData, paymentMethods, lowStockAlerts } from "@/lib/mock-data"
import Link from "next/link"
import { AiOverview } from "./ai-overview"

const CATEGORY_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b"]

const insightIcon = (type: string) => {
    if (type === "positive") return <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
    if (type === "warning") return <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
    return <Info className="h-4 w-4 text-blue-500 shrink-0" />
}
const insightBg = (type: string) => {
    if (type === "positive") return "bg-emerald-50/60 border-emerald-100"
    if (type === "warning") return "bg-amber-50/60 border-amber-100"
    return "bg-blue-50/60 border-blue-100"
}

export function OverviewSection() {
    const [targetSales, setTargetSales] = useState(13000)
    const [isEditingTarget, setIsEditingTarget] = useState(false)
    const [targetInput, setTargetInput] = useState("13000")

    const streakData = useMemo(() => {
        let streakCount = 0;
        let revenueDuringStreak = 0;
        const salesTrend = overviewData.salesTrend;

        // Iterate backwards from the most recent day
        for (let i = salesTrend.length - 1; i >= 0; i--) {
            if (salesTrend[i].sales >= targetSales) {
                streakCount++;
                revenueDuringStreak += salesTrend[i].sales;
            } else {
                break; // Streak broken
            }
        }
        return { streakCount, revenueDuringStreak };
    }, [targetSales])

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Dashboard Overview</h2>
                    <p className="text-sm text-slate-500">Track your business performance.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="h-9 gap-2 text-slate-600 font-medium">
                        <CalendarIcon className="h-4 w-4" />
                        Today
                    </Button>
                </div>
            </div>

            <AiOverview />
            
            {/* ── KPI cards ── */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: "Total Sales", value: `$${overviewData.totalSales.toLocaleString()}`, change: "+20.1%", Icon: DollarSign, accent: "text-blue-600", bg: "bg-blue-50/40" },
                    { label: "Total Orders", value: `${overviewData.totalOrders.toLocaleString()}`, change: "+12.5%", Icon: ShoppingBag, accent: "text-purple-600", bg: "bg-purple-50/40" },
                    { label: "Products Sold", value: `${overviewData.totalProductsSold.toLocaleString()}`, change: "+5.4%", Icon: Package, accent: "text-pink-600", bg: "bg-pink-50/40" },
                    { label: "Net Profit", value: `$${overviewData.totalProfit.toLocaleString()}`, change: "+8.2%", Icon: CreditCard, accent: "text-emerald-600", bg: "bg-emerald-50/40" },
                ].map(({ label, value, change, Icon, accent, bg }) => (
                    <Card key={label} className="hover:shadow-md transition-all duration-200 border-slate-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-slate-600">{label}</CardTitle>
                            <div className={`p-1.5 rounded-lg ${bg}`}>
                                <Icon className={`h-4 w-4 ${accent}`} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">{value}</div>
                            <p className="text-xs text-slate-500 mt-1">
                                <span className="text-emerald-600 inline-flex items-center font-medium">
                                    <ArrowUpRight className="h-3 w-3 mr-0.5" />{change}
                                </span>{" "}from last month
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* ── Quick insights row ── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 border-none text-white shadow-lg shadow-blue-200">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-medium text-blue-200 uppercase tracking-widest">Top Selling Product</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <div>
                            <div className="text-xl font-bold">{overviewData.topSellingProduct}</div>
                            <p className="text-xs text-blue-200 mt-1">12.5% more volume than #2</p>
                        </div>
                        <Trophy className="h-8 w-8 text-yellow-300 opacity-80" />
                    </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-violet-600 to-purple-700 border-none text-white shadow-lg shadow-purple-200">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-medium text-purple-200 uppercase tracking-widest">Peak Hour</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <div>
                            <div className="text-xl font-bold">{overviewData.peakHour}</div>
                            <p className="text-xs text-purple-200 mt-1">Busiest window of the day</p>
                        </div>
                        <Clock className="h-8 w-8 text-purple-200 opacity-80" />
                    </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-emerald-600 to-teal-700 border-none text-white shadow-lg shadow-emerald-200">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-medium text-emerald-200 uppercase tracking-widest">Best Day of Week</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <div>
                            <div className="text-xl font-bold">{overviewData.bestDay}</div>
                            <p className="text-xs text-emerald-200 mt-1">Avg 48% above daily mean</p>
                        </div>
                        <Star className="h-8 w-8 text-yellow-300 opacity-80" />
                    </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-orange-500 to-red-600 border-none text-white shadow-lg shadow-orange-200 hover:scale-[1.02] transition-transform relative overflow-hidden group">
                    <div className="absolute -right-4 -top-4 opacity-20 transform group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                        <Flame className="h-24 w-24" />
                    </div>
                    <CardHeader className="pb-2 relative z-10">
                        <CardTitle className="text-xs font-medium text-orange-200 uppercase tracking-widest flex items-center gap-1.5">
                            Sales Streak <Flame className="h-3.5 w-3.5 text-yellow-300" />
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10">
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-2xl font-black tracking-tight">{streakData.streakCount} Days</div>
                            {streakData.streakCount > 0 ? (
                                <div className="flex gap-1">
                                    {Array.from({ length: Math.min(streakData.streakCount, 7) }).map((_, i) => (
                                        <div key={i} className="w-1.5 h-6 bg-yellow-300 rounded-full opacity-90 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-sm font-semibold text-red-200">Streak Broken</div>
                            )}
                        </div>
                        
                        {isEditingTarget ? (
                            <div className="flex items-center gap-2 mt-2">
                                <span className="text-xs font-medium">$</span>
                                <input 
                                    type="number" 
                                    className="bg-white/20 border border-white/30 text-white rounded px-2 py-1 text-xs w-20 outline-none focus:bg-white/30"
                                    value={targetInput}
                                    onChange={(e) => setTargetInput(e.target.value)}
                                    autoFocus
                                />
                                <button 
                                    onClick={() => {
                                        setTargetSales(Number(targetInput) || 0)
                                        setIsEditingTarget(false)
                                    }}
                                    className="p-1 hover:bg-white/20 rounded transition-colors"
                                >
                                    <Check className="w-3 h-3" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-1 mt-1 group-hover:gap-2 transition-all">
                                <p className="text-[11px] text-white/90 leading-relaxed font-medium">
                                    Target: <span className="font-bold">${targetSales.toLocaleString()}</span>/day
                                </p>
                                <button 
                                    onClick={() => setIsEditingTarget(true)}
                                    className="p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20 rounded"
                                >
                                    <Pencil className="w-3 h-3" />
                                </button>
                            </div>
                        )}
                        
                        {streakData.streakCount > 0 && (
                            <p className="text-[10px] text-white/80 mt-1">
                                Generated <span className="text-yellow-300 font-bold">${streakData.revenueDuringStreak.toLocaleString()}</span> over the last {streakData.streakCount} days!
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* ── Charts row ── */}
            <div className="grid gap-4 lg:grid-cols-7">
                {/* Daily Sales Trend */}
                <Card className="col-span-4 shadow-sm border-slate-200">
                    <CardHeader>
                        <CardTitle className="text-slate-800">Daily Sales Trend</CardTitle>
                        <CardDescription>Revenue performance – current week</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={overviewData.salesTrend}>
                                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                    <Tooltip
                                        cursor={{ fill: "#f1f5f9" }}
                                        contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`, "Sales"]}
                                    />
                                    <Bar dataKey="sales" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Sales by Category */}
                <Card className="col-span-3 shadow-sm border-slate-200">
                    <CardHeader>
                        <CardTitle className="text-slate-800">Sales by Category</CardTitle>
                        <CardDescription>Revenue split across item types</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={[
                                        { name: 'Hot Beverages', value: 45 },
                                        { name: 'Pastries', value: 25 },
                                        { name: 'Cold Drinks', value: 20 },
                                        { name: 'Merch', value: 10 }
                                    ]} cx="50%" cy="50%"
                                        innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                                        {[45, 25, 20, 10].map((_, i) => (
                                            <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-2 mt-2">
                            {[
                                { name: 'Hot Beverages', value: 45 },
                                { name: 'Pastries', value: 25 },
                                { name: 'Cold Drinks', value: 20 },
                                { name: 'Merch', value: 10 }
                            ].map((cat, i) => (
                                <div key={cat.name} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center">
                                        <div className="w-2.5 h-2.5 rounded-full mr-2.5" style={{ backgroundColor: CATEGORY_COLORS[i] }} />
                                        <span className="text-slate-600">{cat.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full" style={{ width: `${cat.value}%`, backgroundColor: CATEGORY_COLORS[i] }} />
                                        </div>
                                        <span className="font-semibold w-8 text-right">{cat.value}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Payment Methods */}
                <Card className="col-span-3 shadow-sm border-slate-200">
                    <CardHeader>
                        <CardTitle className="text-slate-800">Payment Methods</CardTitle>
                        <CardDescription>Revenue split by payment type</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={paymentMethods} cx="50%" cy="50%"
                                        innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                                        {paymentMethods.map((_, i) => (
                                            <Cell key={i} fill={["#10b981", "#8b5cf6", "#f59e0b", "#3b82f6"][i % 4]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-2 mt-2">
                            {paymentMethods.map((method, i) => (
                                <div key={method.name} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center">
                                        <div className="w-2.5 h-2.5 rounded-full mr-2.5" style={{ backgroundColor: ["#10b981", "#8b5cf6", "#f59e0b", "#3b82f6"][i] }} />
                                        <span className="text-slate-600">{method.name}</span>
                                    </div>
                                    <div className="font-semibold">{method.value}%</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Hourly Sales Trend ── */}
            <Card className="shadow-sm border-slate-200">
                <CardHeader>
                    <CardTitle className="text-slate-800">Hourly Sales Trend</CardTitle>
                    <CardDescription>Revenue throughput across all operating hours today</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={overviewData.hourlySales}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <Tooltip
                                    contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                    formatter={(v: number | undefined) => [`$${v ?? 0}`, "Revenue"]}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#8b5cf6" strokeWidth={2.5}
                                    fill="url(#colorSales)" dot={{ r: 3, fill: "#8b5cf6" }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* ── Top 3 Items Today + Recent Transactions ── */}
            <div className="grid gap-4 lg:grid-cols-5">
                {/* Top 3 items */}
                <Card className="col-span-2 shadow-sm border-slate-200">
                    <CardHeader>
                        <CardTitle className="text-slate-800">Top 3 Items Today</CardTitle>
                        <CardDescription>Best performers in today's session</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {overviewData.top3Today.map((item) => (
                            <div key={item.rank} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${item.rank === 1 ? "bg-yellow-100 text-yellow-700" :
                                    item.rank === 2 ? "bg-slate-200 text-slate-700" :
                                        "bg-orange-100 text-orange-700"
                                    }`}>#{item.rank}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="font-semibold text-slate-900 truncate">{item.name}</div>
                                    <div className="text-xs text-slate-500">{item.sold} sold</div>
                                </div>
                                <div className="text-sm font-bold text-emerald-600">${item.revenue}</div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Low Stock Alerts */}
                <Card className="col-span-3 lg:col-span-2 shadow-sm border-slate-200 border-l-4 border-l-amber-500">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-slate-800 flex items-center gap-2">
                                <AlertTriangle className="h-5 w-5 text-amber-500" />
                                Low Stock Alerts
                            </CardTitle>
                            <CardDescription>Items running out soon</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" asChild className="text-blue-600 hover:text-blue-700">
                            <Link href="/inventory">Restock <ChevronRight className="h-3 w-3 ml-1" /></Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {lowStockAlerts.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                                <div>
                                    <div className="font-semibold text-slate-900 text-sm">{item.name}</div>
                                    <div className="text-xs text-slate-500 mt-0.5">Remaining: <span className="font-bold text-slate-700">{item.remaining}</span></div>
                                </div>
                                <Badge className={item.status === 'critical' ? 'bg-red-100 text-red-700 hover:bg-red-100' : 'bg-amber-100 text-amber-700 hover:bg-amber-100'}>
                                    {item.status}
                                </Badge>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Recent Transactions */}
                <Card className="col-span-3 shadow-sm border-slate-200">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-slate-800">Recent Transactions</CardTitle>
                            <CardDescription>Last 5 orders at a glance</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" asChild className="text-blue-600 hover:text-blue-700">
                            <Link href="/orders">View All <ChevronRight className="h-3 w-3 ml-1" /></Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Order</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                    <TableHead className="text-right">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {overviewData.recentTransactions.map((tx) => (
                                    <TableRow key={tx.id}>
                                        <TableCell>
                                            <div className="font-mono text-xs font-semibold text-slate-700">{tx.id}</div>
                                            <div className="text-[10px] text-slate-400">{tx.time}</div>
                                        </TableCell>
                                        <TableCell className="font-medium text-sm">{tx.customer}</TableCell>
                                        <TableCell className="text-right font-semibold">${tx.amount.toFixed(2)}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge className={
                                                tx.status === "completed" ? "bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100" :
                                                    tx.status === "refunded" ? "bg-red-100 text-red-700 border-none hover:bg-red-100" :
                                                        "bg-amber-100 text-amber-700 border-none hover:bg-amber-100"
                                            }>
                                                {tx.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* ── Business Insights & Alerts ── */}
            <Card className="shadow-sm border-slate-200">
                <CardHeader>
                    <CardTitle className="text-slate-800">Business Insights & Alerts</CardTitle>
                    <CardDescription>Auto-generated insights based on today's data</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {overviewData.insights.map((insight, i) => (
                            <div key={i} className={`flex items-start gap-3 p-4 rounded-xl border ${insightBg(insight.type)}`}>
                                {insightIcon(insight.type)}
                                <p className="text-sm text-slate-700 leading-relaxed">{insight.message}</p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* ── Actionable Alerts Row ── */}
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex items-center p-4 bg-red-50 border border-red-100 rounded-xl cursor-pointer hover:bg-red-100/80 transition-colors">
                    <div className="p-3 bg-white rounded-lg shadow-sm mr-4">
                        <AlertTriangle className="h-6 w-6 text-red-500" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-red-900">High Expenses Detected</h4>
                        <p className="text-xs text-red-700 mt-1">Marketing spend is 20% over budget.</p>
                    </div>
                </div>
                <div className="flex items-center p-4 bg-amber-50 border border-amber-100 rounded-xl cursor-pointer hover:bg-amber-100/80 transition-colors">
                    <div className="p-3 bg-white rounded-lg shadow-sm mr-4">
                        <Package className="h-6 w-6 text-amber-500" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-amber-900">3 Items Low on Stock</h4>
                        <p className="text-xs text-amber-700 mt-1">Coffee beans and milk are running low.</p>
                    </div>
                </div>
                <div className="flex items-center p-4 bg-blue-50 border border-blue-100 rounded-xl cursor-pointer hover:bg-blue-100/80 transition-colors">
                    <div className="p-3 bg-white rounded-lg shadow-sm mr-4">
                        <User className="h-6 w-6 text-blue-500" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-blue-900">5 Inactive VIP Customers</h4>
                        <p className="text-xs text-blue-700 mt-1">Send a win-back offer now.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
