"use client"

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
import { AlertCircle, TrendingDown, TrendingUp, Lightbulb, PackageOpen } from "lucide-react"
import { inventoryData } from "@/lib/mock-data"

const VELOCITY_COLOR: Record<string, string> = {
    Fast: "#10b981",
    Normal: "#3b82f6",
    Slow: "#f59e0b",
}

export function InventorySection() {
    const lowItems = inventoryData.stockLevels.filter(i => i.current <= i.min)
    const overstockItems = inventoryData.stockLevels.filter(i => i.current > i.max)

    return (
        <div className="space-y-8">
            {/* ── Alert banners ── */}
            {lowItems.length > 0 && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
                    <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
                    <div>
                        <span className="font-semibold text-red-800">Low Stock Alert: </span>
                        <span className="text-sm text-red-700">{lowItems.map(i => i.item).join(", ")} are below safety thresholds.</span>
                    </div>
                </div>
            )}
            {overstockItems.length > 0 && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
                    <PackageOpen className="h-5 w-5 text-amber-600 shrink-0" />
                    <div>
                        <span className="font-semibold text-amber-800">Overstock Alert: </span>
                        <span className="text-sm text-amber-700">{overstockItems.map(i => i.item).join(", ")} exceed maximum capacity.</span>
                    </div>
                </div>
            )}

            {/* ── Stock Level Cards ── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {inventoryData.stockLevels.map((item) => {
                    const pct = Math.min((item.current / item.max) * 100, 100)
                    const isLow = item.current <= item.min
                    const isOverstock = item.current > item.max
                    const barColor = isLow ? "#ef4444" : isOverstock ? "#f59e0b" : "#3b82f6"
                    return (
                        <Card key={item.item} className={`border ${isLow ? "border-red-200 bg-red-50/10" : isOverstock ? "border-amber-200 bg-amber-50/10" : "border-slate-200"} hover:shadow-md transition-all`}>
                            <CardHeader className="py-3 px-4 flex flex-row items-center justify-between space-y-0">
                                <CardTitle className="text-sm font-medium text-slate-700 leading-tight">{item.item}</CardTitle>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={{
                                        backgroundColor: `${VELOCITY_COLOR[item.velocity]}20`,
                                        color: VELOCITY_COLOR[item.velocity],
                                    }}>{item.velocity}</span>
                                    {isLow && <AlertCircle className="h-4 w-4 text-red-500" />}
                                    {isOverstock && <PackageOpen className="h-4 w-4 text-amber-500" />}
                                </div>
                            </CardHeader>
                            <CardContent className="py-2 px-4">
                                <div className="flex items-end justify-between mb-2">
                                    <div className="text-2xl font-bold text-slate-900">{item.current}<span className="text-sm text-slate-400 font-normal ml-1">{item.unit}</span></div>
                                    <div className="text-xs text-slate-400">max {item.max}</div>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: barColor }} />
                                </div>
                                {isLow && <p className="mt-1.5 text-[10px] text-red-600 font-medium">Critical – below min ({item.min})</p>}
                                {isOverstock && <p className="mt-1.5 text-[10px] text-amber-600 font-medium">Over capacity</p>}
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            {/* ── Movement Chart + Movement Analysis ── */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Stock Movement Chart</CardTitle>
                        <CardDescription>Units sold per item – fast vs slow movers</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={inventoryData.movementChart} layout="vertical" barSize={20}>
                                    <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis type="category" dataKey="item" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={96} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                    <Bar dataKey="sales" name="Units Sold" radius={[0, 6, 6, 0]}>
                                        {inventoryData.movementChart.map((entry, i) => (
                                            <Cell key={i} fill={i < 3 ? "#10b981" : i < 5 ? "#3b82f6" : "#f59e0b"} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Inventory Movement Analysis</CardTitle>
                        <CardDescription>Fast-moving vs slow-moving categorization</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 border-l-4 border-emerald-500 bg-emerald-50/40 rounded-r-xl">
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center text-sm font-semibold text-emerald-800">
                                    <TrendingUp className="h-4 w-4 mr-2" /> Fast Moving
                                </div>
                                <Badge className="bg-emerald-500 hover:bg-emerald-500 text-xs">+18%</Badge>
                            </div>
                            <p className="text-xs text-emerald-700">Caramel Syrup, Coffee Beans, Milk</p>
                        </div>
                        <div className="p-4 border-l-4 border-blue-400 bg-blue-50/40 rounded-r-xl">
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center text-sm font-semibold text-blue-800">
                                    <TrendingUp className="h-4 w-4 mr-2" /> Normal Velocity
                                </div>
                                <Badge className="bg-blue-400 hover:bg-blue-400 text-xs">Stable</Badge>
                            </div>
                            <p className="text-xs text-blue-700">Paper Cups, Sugar, Vanilla Syrup</p>
                        </div>
                        <div className="p-4 border-l-4 border-amber-500 bg-amber-50/40 rounded-r-xl">
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center text-sm font-semibold text-amber-800">
                                    <TrendingDown className="h-4 w-4 mr-2" /> Slow Moving
                                </div>
                                <Badge variant="outline" className="text-amber-600 border-amber-300 text-xs">-5%</Badge>
                            </div>
                            <p className="text-xs text-amber-700">Oat Milk (overstock risk)</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Restocking Suggestions Table ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Predictive Restocking Suggestions</CardTitle>
                    <CardDescription>AI-driven restock recommendations based on current velocity & demand trends</CardDescription>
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
        </div>
    )
}
