"use client"

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend, LineChart, Line
} from "recharts"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, ShoppingCart, DollarSign, Users2, Lightbulb } from "lucide-react"
import { staffData, shiftData, staffHourlyOrders } from "@/lib/mock-data"

const SHIFT_COLORS: Record<string, string> = {
    Morning: "bg-amber-100 text-amber-800",
    Evening: "bg-blue-100 text-blue-800",
}

const STAFF_COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899"]

export function StaffSection() {
    const topStaff = [...staffData].sort((a, b) => b.orders - a.orders)[0]

    return (
        <div className="space-y-8">
            {/* ── Staff Performance Cards ── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {staffData.map((s, idx) => (
                    <Card key={s.name} className="hover:shadow-md transition-all border-slate-200">
                        <CardHeader className="flex flex-row items-center gap-3 pb-2">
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
                                <Badge className={`${SHIFT_COLORS[s.shift]} border-none text-[10px] hover:${SHIFT_COLORS[s.shift]}`}>{s.shift}</Badge>
                                <span className="text-xs font-semibold text-emerald-600">${s.revenue.toLocaleString()}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* ── Hourly Orders by Staff ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Orders Per Hour by Staff</CardTitle>
                    <CardDescription>Throughput breakdown across the day per team member</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={staffHourlyOrders}>
                                <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                <Legend />
                                {staffData.map((s, idx) => (
                                    <Line key={s.name} type="monotone" dataKey={s.name.split(" ")[0]}
                                        stroke={STAFF_COLORS[idx]} strokeWidth={2}
                                        dot={false} connectNulls={false}
                                    />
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
                                <BarChart data={staffData.map(s => ({ name: s.name.split(" ")[0], revenue: s.revenue }))}>
                                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`, "Revenue"]} />
                                    <Bar dataKey="revenue" fill="#3b82f6" radius={[5, 5, 0, 0]} />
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
                        <Lightbulb className="h-5 w-5 text-amber-500" />
                        Staffing Recommendations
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
                            <strong className="text-slate-900">Evening surge (6pm – 7pm):</strong> Evening team hit 42 orders/hour with only 2 staff. Average fulfillment time spikes to 5.8m. Recommend rotating a morning barista to cover this window.
                        </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-amber-100">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            <strong className="text-slate-900">Top Performer:</strong> {topStaff.name} leads with {topStaff.orders} orders at a {topStaff.avgTime} avg fulfillment time and a {topStaff.feedback} rating. Consider mentoring program.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
