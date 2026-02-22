"use client"

import { useState } from "react"
import { orderHistory } from "@/lib/mock-data"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, Download, Eye } from "lucide-react"

const statusColors: Record<string, string> = {
    completed: "bg-emerald-100 text-emerald-800",
    refunded: "bg-red-100 text-red-700",
    pending: "bg-amber-100 text-amber-700",
}

const payColors: Record<string, string> = {
    Card: "bg-blue-100 text-blue-700",
    Cash: "bg-slate-100 text-slate-700",
    Loyalty: "bg-purple-100 text-purple-700",
}

export default function OrdersPage() {
    const [search, setSearch] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")

    const filtered = orderHistory.filter(o => {
        const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
            o.customer.toLowerCase().includes(search.toLowerCase())
        const matchStatus = statusFilter === "all" || o.status === statusFilter
        return matchSearch && matchStatus
    })

    const totalRevenue = filtered.reduce((a, o) => o.status !== "refunded" ? a + o.total : a, 0)
    const refunds = filtered.filter(o => o.status === "refunded").length

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Order History</h2>
                    <p className="text-slate-500">Browse and search all recent transactions.</p>
                </div>
                <Button variant="outline" size="sm" className="shadow-sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                </Button>
            </div>

            {/* ── Summary cards ── */}
            <div className="grid gap-4 sm:grid-cols-3">
                <Card className="border-slate-200">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Showing Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{filtered.length}</div>
                    </CardContent>
                </Card>
                <Card className="border-slate-200">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Revenue (filtered)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-700">${totalRevenue.toFixed(2)}</div>
                    </CardContent>
                </Card>
                <Card className="border-slate-200">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Refunds</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">{refunds}</div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Filters ── */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search by order ID or customer..."
                        className="pl-10"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[160px]">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="refunded">Refunded</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* ── Table ── */}
            <Card className="shadow-sm border-slate-200">
                <CardHeader>
                    <CardTitle>Transaction Log</CardTitle>
                    <CardDescription>All {filtered.length} orders matching your filters</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Date / Time</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Items</TableHead>
                                <TableHead>Payment</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                                <TableHead className="text-right">Status</TableHead>
                                <TableHead />
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={8} className="text-center text-slate-400 py-8">No orders match your search.</TableCell>
                                </TableRow>
                            ) : filtered.map((o) => (
                                <TableRow key={o.id} className="hover:bg-slate-50/60">
                                    <TableCell>
                                        <span className="font-mono text-xs font-semibold text-slate-700">{o.id}</span>
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-xs text-slate-700 font-medium">{o.time}</div>
                                        <div className="text-[10px] text-slate-400">{o.date}</div>
                                    </TableCell>
                                    <TableCell className="font-medium">{o.customer}</TableCell>
                                    <TableCell>
                                        <div className="text-xs text-slate-500 max-w-[180px]">{o.items.join(", ")}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={`${payColors[o.payMethod] ?? "bg-slate-100 text-slate-700"} border-none text-xs hover:${payColors[o.payMethod]}`}>
                                            {o.payMethod}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-bold">${o.total.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge className={`${statusColors[o.status]} border-none text-xs hover:${statusColors[o.status]}`}>
                                            {o.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon" className="h-7 w-7">
                                            <Eye className="h-3.5 w-3.5 text-slate-400" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
