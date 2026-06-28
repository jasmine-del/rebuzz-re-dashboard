"use client"

import { useState } from "react"
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Clock, ShoppingCart, DollarSign, Users2, Lightbulb, ArrowLeft, TrendingUp, Award, AlertCircle, Receipt, Banknote, CalendarDays, ArrowDownRight, ArrowUpRight } from "lucide-react"
import { staffData, shiftData, staffHourlyOrders } from "@/lib/mock-data"

const SHIFT_COLORS: Record<string, string> = {
    Morning: "bg-amber-100 text-amber-800",
    Evening: "bg-blue-100 text-blue-800",
}
const STAFF_COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899"]

// Per-staff detail mock data
const STAFF_DETAILS: Record<string, {
    weeklyOrders: { day: string; orders: number }[]
    topItems: { name: string; count: number }[]
    insights: string[]
    refunds: number
    upsells: number
    shifts: { day: string; start: string; end: string; hours: number }[]
    transactions: number
    totalPayIn: number   // Revenue collected during their shifts (Rs)
    totalPayOut: number  // Staff salary / pay this period (Rs)
    hourlyRate: number   // Rs per hour
}> = {
    "Emma Wilson": {
        weeklyOrders: [
            { day: "Mon", orders: 48 }, { day: "Tue", orders: 52 }, { day: "Wed", orders: 45 },
            { day: "Thu", orders: 50 }, { day: "Fri", orders: 55 }, { day: "Sat", orders: 62 }, { day: "Sun", orders: 58 }
        ],
        topItems: [
            { name: "Classic Latte", count: 82 }, { name: "Cappuccino", count: 64 },
            { name: "Cold Brew", count: 41 }, { name: "Croissant", count: 38 }
        ],
        insights: [
            "Consistently fast during morning peak — avg 4.2m even at 55 orders/h",
            "Strong upsell rate on pastries with coffee orders",
            "Zero refunds in the past 7 days"
        ],
        refunds: 0, upsells: 34,
        shifts: [
            { day: "Mon", start: "7:00 AM", end: "1:00 PM", hours: 6 },
            { day: "Tue", start: "7:00 AM", end: "1:00 PM", hours: 6 },
            { day: "Wed", start: "7:00 AM", end: "1:00 PM", hours: 6 },
            { day: "Thu", start: "7:00 AM", end: "1:00 PM", hours: 6 },
            { day: "Fri", start: "7:00 AM", end: "2:00 PM", hours: 7 },
        ],
        transactions: 310, totalPayIn: 5960, totalPayOut: 18200, hourlyRate: 450
    },
    "Liam Davis": {
        weeklyOrders: [
            { day: "Mon", orders: 42 }, { day: "Tue", orders: 45 }, { day: "Wed", orders: 38 },
            { day: "Thu", orders: 44 }, { day: "Fri", orders: 48 }, { day: "Sat", orders: 55 }, { day: "Sun", orders: 50 }
        ],
        topItems: [
            { name: "Iced Caramel Macchiato", count: 75 }, { name: "Classic Latte", count: 58 },
            { name: "Avocado Toast", count: 32 }, { name: "Muffin", count: 28 }
        ],
        insights: [
            "Highest customer satisfaction rating at 4.9 — customers love his attention to detail",
            "Best at handling complex custom orders without errors",
            "Slightly slower during high-traffic windows — consider pairing with a runner"
        ],
        refunds: 1, upsells: 28,
        shifts: [
            { day: "Mon", start: "7:00 AM", end: "1:00 PM", hours: 6 },
            { day: "Tue", start: "7:00 AM", end: "1:00 PM", hours: 6 },
            { day: "Thu", start: "7:00 AM", end: "1:00 PM", hours: 6 },
            { day: "Sat", start: "7:00 AM", end: "2:00 PM", hours: 7 },
            { day: "Sun", start: "8:00 AM", end: "1:00 PM", hours: 5 },
        ],
        transactions: 282, totalPayIn: 5100, totalPayOut: 15500, hourlyRate: 420
    },
    "Sophia Brown": {
        weeklyOrders: [
            { day: "Mon", orders: 35 }, { day: "Tue", orders: 38 }, { day: "Wed", orders: 32 },
            { day: "Thu", orders: 36 }, { day: "Fri", orders: 40 }, { day: "Sat", orders: 48 }, { day: "Sun", orders: 42 }
        ],
        topItems: [
            { name: "Cold Brew", count: 60 }, { name: "Matcha Latte", count: 44 },
            { name: "Sandwich", count: 35 }, { name: "Classic Latte", count: 30 }
        ],
        insights: [
            "Afternoon specialist — her shift generates the most consistent revenue 1–5 PM",
            "Has been successfully pushing the Matcha Latte — rare among the team",
            "2 refunds this week, both during the busy 4 PM window — may need support then"
        ],
        refunds: 2, upsells: 22,
        shifts: [
            { day: "Mon", start: "1:00 PM", end: "9:00 PM", hours: 8 },
            { day: "Tue", start: "1:00 PM", end: "9:00 PM", hours: 8 },
            { day: "Wed", start: "1:00 PM", end: "9:00 PM", hours: 8 },
            { day: "Fri", start: "1:00 PM", end: "9:00 PM", hours: 8 },
            { day: "Sat", start: "1:00 PM", end: "9:00 PM", hours: 8 },
        ],
        transactions: 271, totalPayIn: 4680, totalPayOut: 14400, hourlyRate: 360
    },
    "James Taylor": {
        weeklyOrders: [
            { day: "Mon", orders: 28 }, { day: "Tue", orders: 30 }, { day: "Wed", orders: 25 },
            { day: "Thu", orders: 29 }, { day: "Fri", orders: 34 }, { day: "Sat", orders: 40 }, { day: "Sun", orders: 36 }
        ],
        topItems: [
            { name: "Espresso", count: 48 }, { name: "Cappuccino", count: 38 },
            { name: "Cookie", count: 22 }, { name: "Cold Brew", count: 20 }
        ],
        insights: [
            "Junior Barista showing great improvement — order volume up 15% vs last month",
            "Average fulfillment time is 5.8m — mentorship from Emma is recommended",
            "3 refunds this week — review order accuracy during rush hours"
        ],
        refunds: 3, upsells: 12,
        shifts: [
            { day: "Tue", start: "1:00 PM", end: "8:00 PM", hours: 7 },
            { day: "Wed", start: "1:00 PM", end: "8:00 PM", hours: 7 },
            { day: "Thu", start: "1:00 PM", end: "8:00 PM", hours: 7 },
            { day: "Sat", start: "2:00 PM", end: "9:00 PM", hours: 7 },
            { day: "Sun", start: "2:00 PM", end: "9:00 PM", hours: 7 },
        ],
        transactions: 222, totalPayIn: 4020, totalPayOut: 12600, hourlyRate: 360
    },
    "Aisha Patel": {
        weeklyOrders: [
            { day: "Mon", orders: 55 }, { day: "Tue", orders: 58 }, { day: "Wed", orders: 52 },
            { day: "Thu", orders: 57 }, { day: "Fri", orders: 62 }, { day: "Sat", orders: 70 }, { day: "Sun", orders: 64 }
        ],
        topItems: [
            { name: "Classic Latte", count: 95 }, { name: "Iced Caramel Macchiato", count: 72 },
            { name: "Avocado Toast", count: 48 }, { name: "Croissant", count: 42 }
        ],
        insights: [
            "Top performer overall — highest orders, revenue AND best fulfillment time at 3.9m",
            "Handles peak rush (10–11 AM) almost single-handedly, processing 55+ orders/hour",
            "Excellent shift lead skills — team errors drop significantly when she's on the floor"
        ],
        refunds: 0, upsells: 45,
        shifts: [
            { day: "Mon", start: "7:00 AM", end: "2:00 PM", hours: 7 },
            { day: "Tue", start: "7:00 AM", end: "2:00 PM", hours: 7 },
            { day: "Wed", start: "7:00 AM", end: "2:00 PM", hours: 7 },
            { day: "Thu", start: "7:00 AM", end: "2:00 PM", hours: 7 },
            { day: "Sat", start: "7:00 AM", end: "3:00 PM", hours: 8 },
            { day: "Sun", start: "7:00 AM", end: "1:00 PM", hours: 6 },
        ],
        transactions: 418, totalPayIn: 6240, totalPayOut: 22000, hourlyRate: 520
    }
}

function StaffDetailView({ staff, color, onBack }: { staff: typeof staffData[0]; color: string; onBack: () => void }) {
    const details = STAFF_DETAILS[staff.name]
    const initials = staff.name.split(" ").map(n => n[0]).join("")

    const radarData = [
        { metric: "Speed", value: staff.avgTime === "3.9m" ? 98 : staff.avgTime === "4.2m" ? 90 : staff.avgTime === "4.5m" ? 82 : staff.avgTime === "5.1m" ? 70 : 60 },
        { metric: "Volume", value: Math.round((staff.orders / 255) * 100) },
        { metric: "Rating", value: Math.round((staff.feedback / 5) * 100) },
        { metric: "Revenue", value: Math.round((staff.revenue / 6240) * 100) },
        { metric: "Accuracy", value: Math.max(50, 100 - details.refunds * 15) },
        { metric: "Upsells", value: Math.round((details.upsells / 45) * 100) },
    ]

    const totalShiftHours = details.shifts.reduce((sum, s) => sum + s.hours, 0)
    const payrollCost = totalShiftHours * details.hourlyRate

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" onClick={onBack} className="text-slate-500 hover:text-slate-800 -ml-2">
                    <ArrowLeft className="h-4 w-4 mr-1" /> All Staff
                </Button>
            </div>

            {/* Header */}
            <Card className="border-slate-200 overflow-hidden">
                <div className="h-2 w-full" style={{ backgroundColor: color }} />
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <Avatar className="h-16 w-16 shrink-0">
                            <AvatarFallback className="font-bold text-white text-xl" style={{ backgroundColor: color }}>
                                {initials}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <h3 className="text-2xl font-bold text-slate-900">{staff.name}</h3>
                            <p className="text-slate-500">{staff.role} · <Badge className={`${SHIFT_COLORS[staff.shift]} border-none text-xs ml-1`}>{staff.shift} Shift</Badge></p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {[
                                { label: "Bills/Transactions", value: details.transactions, icon: <Receipt className="h-3.5 w-3.5" /> },
                                { label: "Avg Fulfillment", value: staff.avgTime, icon: <Clock className="h-3.5 w-3.5" /> },
                                { label: "Rating", value: `${staff.feedback}★`, icon: <Star className="h-3.5 w-3.5" /> },
                                { label: "Total Pay-In", value: `Rs ${(details.totalPayIn).toLocaleString()}`, icon: <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" /> },
                            ].map(stat => (
                                <div key={stat.label} className="flex flex-col items-center p-3 rounded-xl bg-slate-50 border border-slate-100">
                                    <div className="flex items-center gap-1 text-slate-400 mb-1">{stat.icon}<span className="text-[10px] uppercase">{stat.label}</span></div>
                                    <span className="text-lg font-bold text-slate-900">{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Pay In / Pay Out Summary */}
            <div className="grid gap-4 sm:grid-cols-3">
                <Card className="shadow-sm border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-emerald-100">
                                <ArrowUpRight className="h-5 w-5 text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Total Pay-In (Revenue)</p>
                                <p className="text-2xl font-bold text-emerald-700">Rs {details.totalPayIn.toLocaleString()}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">Revenue generated during their shifts</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm border-red-200 bg-gradient-to-br from-red-50 to-white">
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-red-100">
                                <ArrowDownRight className="h-5 w-5 text-red-500" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Total Pay-Out (Salary)</p>
                                <p className="text-2xl font-bold text-red-600">Rs {details.totalPayOut.toLocaleString()}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">Monthly salary expense</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm border-blue-200 bg-gradient-to-br from-blue-50 to-white">
                    <CardContent className="pt-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-blue-100">
                                <Banknote className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Revenue-to-Cost Ratio</p>
                                <p className="text-2xl font-bold text-blue-700">{(details.totalPayIn / details.totalPayOut * 100).toFixed(0)}%</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">Pay-in as % of pay-out</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                {/* Weekly Order Trend */}
                <Card className="shadow-sm">
                    <CardHeader><CardTitle className="text-base">Orders This Week</CardTitle></CardHeader>
                    <CardContent>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={details.weeklyOrders}>
                                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                    <Bar dataKey="orders" fill={color} radius={[5, 5, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Performance Radar */}
                <Card className="shadow-sm">
                    <CardHeader><CardTitle className="text-base">Performance Radar</CardTitle></CardHeader>
                    <CardContent>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart data={radarData}>
                                    <PolarGrid stroke="#e2e8f0" />
                                    <PolarAngleAxis dataKey="metric" fontSize={10} stroke="#94a3b8" />
                                    <Radar name={staff.name.split(" ")[0]} dataKey="value" stroke={color} fill={color} fillOpacity={0.25} strokeWidth={2} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Shift Schedule */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                        <CalendarDays className="h-4 w-4" style={{ color }} />
                        Shift Schedule This Week
                    </CardTitle>
                    <CardDescription>{details.shifts.length} shifts · {totalShiftHours} total hours · Rs {details.hourlyRate}/hr</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                        {details.shifts.map((shift, i) => (
                            <div key={i} className="rounded-xl border p-3 bg-slate-50 text-center hover:shadow-sm transition-all" style={{ borderColor: `${color}40` }}>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">{shift.day}</p>
                                <p className="text-sm font-semibold text-slate-800 mt-1">{shift.start}</p>
                                <p className="text-[10px] text-slate-400">to {shift.end}</p>
                                <div className="mt-2 px-2 py-1 rounded-full text-[10px] font-semibold" style={{ backgroundColor: `${color}20`, color }}>
                                    {shift.hours}h
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Top Items + Insights */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="shadow-sm">
                    <CardHeader><CardTitle className="text-base">Top Items Served</CardTitle><CardDescription>Most sold this week</CardDescription></CardHeader>
                    <CardContent className="space-y-3">
                        {details.topItems.map((item, i) => (
                            <div key={item.name} className="flex items-center gap-3">
                                <span className="text-xs font-bold text-slate-400 w-4">#{i + 1}</span>
                                <div className="flex-1">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-sm font-medium text-slate-700">{item.name}</span>
                                        <span className="text-xs text-slate-500">{item.count} served</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${(item.count / details.topItems[0].count) * 100}%`, backgroundColor: color }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card className="shadow-sm bg-amber-50/30 border-amber-100">
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2 text-amber-900">
                            <Lightbulb className="h-4 w-4 text-amber-500" /> Manager Insights
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {details.insights.map((insight, i) => (
                            <div key={i} className="flex gap-2.5 p-3 rounded-xl bg-white border border-amber-100">
                                {details.refunds > 1 && i === 2
                                    ? <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                                    : <Award className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />}
                                <p className="text-sm text-slate-700 leading-relaxed">{insight}</p>
                            </div>
                        ))}
                        <div className="flex gap-4 pt-2">
                            <div className="flex-1 p-3 rounded-lg bg-white border border-slate-100 text-center">
                                <div className="text-xl font-bold text-red-500">{details.refunds}</div>
                                <div className="text-[10px] text-slate-400 uppercase">Refunds</div>
                            </div>
                            <div className="flex-1 p-3 rounded-lg bg-white border border-slate-100 text-center">
                                <div className="text-xl font-bold text-emerald-600">{details.upsells}</div>
                                <div className="text-[10px] text-slate-400 uppercase">Upsells</div>
                            </div>
                            <div className="flex-1 p-3 rounded-lg bg-white border border-slate-100 text-center">
                                <div className="text-xl font-bold text-blue-600">{details.transactions}</div>
                                <div className="text-[10px] text-slate-400 uppercase">Bills</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export function StaffSection() {
    const [selectedStaff, setSelectedStaff] = useState<string | null>(null)
    const topStaff = [...staffData].sort((a, b) => b.orders - a.orders)[0]
    const selected = selectedStaff ? staffData.find(s => s.name === selectedStaff) : null
    const selectedColor = selected ? STAFF_COLORS[staffData.indexOf(selected)] : "#3b82f6"

    if (selected) {
        return <StaffDetailView staff={selected} color={selectedColor} onBack={() => setSelectedStaff(null)} />
    }

    return (
        <div className="space-y-8">
            {/* ── Staff Overview Cards (clickable) ── */}
            <div>
                <p className="text-sm text-slate-500 mb-4 flex items-center gap-2">
                    <Users2 className="h-4 w-4" /> Click any team member to see their individual report
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {staffData.map((s, idx) => (
                        <Card
                            key={s.name}
                            className="hover:shadow-md hover:scale-[1.02] transition-all border-slate-200 cursor-pointer group relative overflow-hidden"
                            onClick={() => setSelectedStaff(s.name)}
                        >
                            <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: STAFF_COLORS[idx] }} />
                            <CardHeader className="flex flex-row items-center gap-3 pb-2 pt-5">
                                <Avatar className="h-10 w-10">
                                    <AvatarFallback className="font-bold text-white text-sm" style={{ backgroundColor: STAFF_COLORS[idx] }}>
                                        {s.name.split(" ").map(n => n[0]).join("")}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                    <CardTitle className="text-sm leading-tight truncate">{s.name}</CardTitle>
                                    <CardDescription className="text-xs truncate">{s.role}</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-3 gap-1 text-center mt-1">
                                    <div className="flex flex-col items-center p-1.5 rounded-lg bg-slate-50">
                                        <ShoppingCart className="h-3 w-3 text-slate-400 mb-1" />
                                        <span className="text-xs font-bold">{s.orders}</span>
                                        <span className="text-[9px] text-slate-400">Orders</span>
                                    </div>
                                    <div className="flex flex-col items-center p-1.5 rounded-lg bg-slate-50">
                                        <Clock className="h-3 w-3 text-slate-400 mb-1" />
                                        <span className="text-xs font-bold">{s.avgTime}</span>
                                        <span className="text-[9px] text-slate-400">Avg Time</span>
                                    </div>
                                    <div className="flex flex-col items-center p-1.5 rounded-lg bg-slate-50">
                                        <Star className="h-3 w-3 text-amber-400 mb-1" />
                                        <span className="text-xs font-bold">{s.feedback}</span>
                                        <span className="text-[9px] text-slate-400">Rating</span>
                                    </div>
                                </div>
                                <div className="mt-2 flex items-center justify-between">
                                    <Badge className={`${SHIFT_COLORS[s.shift]} border-none text-[10px]`}>{s.shift}</Badge>
                                    <span className="text-xs font-semibold text-emerald-600">${s.revenue.toLocaleString()}</span>
                                </div>
                                <div className="mt-2 text-center text-[10px] text-slate-400 group-hover:text-indigo-500 transition-colors font-medium">
                                    View full report →
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* ── Hourly Orders ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Orders Per Hour by Staff</CardTitle>
                    <CardDescription>Throughput breakdown across the day per team member</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={staffHourlyOrders}>
                                <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                <Legend />
                                {staffData.map((s, idx) => (
                                    <Line key={s.name} type="monotone" dataKey={s.name.split(" ")[0]}
                                        stroke={STAFF_COLORS[idx]} strokeWidth={2} dot={false} connectNulls={false} />
                                ))}
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* ── Shift Analysis ── */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Shift Analysis Report</CardTitle>
                        <CardDescription>Performance comparison across morning, afternoon, and evening</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Shift</TableHead>
                                    <TableHead className="text-right">Orders</TableHead>
                                    <TableHead className="text-right">Avg Time</TableHead>
                                    <TableHead className="text-right">Revenue</TableHead>
                                    <TableHead className="text-right">Staff</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {shiftData.map((s) => (
                                    <TableRow key={s.shift}>
                                        <TableCell className="font-medium text-xs">{s.shift}</TableCell>
                                        <TableCell className="text-right font-bold">{s.orders}</TableCell>
                                        <TableCell className="text-right text-slate-600">{s.avgTime}m</TableCell>
                                        <TableCell className="text-right text-emerald-700 font-semibold">${s.revenue.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">{s.staff}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Revenue per Staff</CardTitle>
                        <CardDescription>Individual contribution to total revenue</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={staffData.map((s, i) => ({ name: s.name.split(" ")[0], revenue: s.revenue, fill: STAFF_COLORS[i] }))}>
                                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: any) => [`$${v.toLocaleString()}`, "Revenue"]} />
                                    <Bar dataKey="revenue" radius={[5, 5, 0, 0]}>
                                        {staffData.map((_, i) => (
                                            <rect key={i} fill={STAFF_COLORS[i]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Recommendations ── */}
            <Card className="shadow-sm bg-amber-50/30 border-amber-100">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-amber-900">
                        <Lightbulb className="h-5 w-5 text-amber-500" /> Staffing Recommendations
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="p-4 rounded-xl bg-white border border-amber-100">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            <strong className="text-slate-900">Peak Overload (10am – 11am):</strong> {topStaff.name} handles 55 orders/hour alone during this window. Consider adding 1 additional staff member during this period.
                        </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-amber-100">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            <strong className="text-slate-900">Evening surge (6pm – 7pm):</strong> Evening team hit 42 orders/hour with only 2 staff. Recommend rotating a morning barista to cover this window.
                        </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-amber-100">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            <strong className="text-slate-900">Top Performer:</strong> {topStaff.name} leads with {topStaff.orders} orders at a {topStaff.avgTime} avg fulfillment time and a {topStaff.feedback} rating. Consider a mentoring program.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
