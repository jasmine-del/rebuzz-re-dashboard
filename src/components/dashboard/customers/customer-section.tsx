"use client"

import { useState } from "react"
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from "recharts"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Mail, AlertTriangle, Award, Users, Gift, X, UserPlus,
    Receipt, Percent, Trophy, ArrowUpRight, UserCheck, UserX,
    History, Share2, TrendingUp, Star
} from "lucide-react"
import { customerData, customerStatus, referralTracking, customerKPIs } from "@/lib/mock-data"

const SEGMENT_COLORS = ["#10b981", "#f59e0b", "#ef4444"]
const PIE_COLORS = ["#3b82f6", "#10b981"]
const TAX_COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b"]

const tierBg: Record<string, string> = {
    Bronze: "bg-orange-100 text-orange-800",
    Silver: "bg-slate-200 text-slate-700",
    Gold: "bg-yellow-100 text-yellow-800",
    Platinum: "bg-purple-100 text-purple-800",
}


// ── Mock order history per customer ──────────────────────────────────────────
const customerHistory: Record<string, { id: string; date: string; items: string; amount: number; status: string }[]> = {
    "Alex Johnson": [
        { id: "ORD-4821", date: "Feb 20", items: "Classic Latte x2, Croissant x1", amount: 28.50, status: "completed" },
        { id: "ORD-4780", date: "Feb 15", items: "Iced Caramel Macchiato x1", amount: 9.00, status: "completed" },
        { id: "ORD-4741", date: "Feb 10", items: "Avocado Toast x1, Espresso x1", amount: 14.50, status: "refunded" },
    ],
    "Sarah Miller": [
        { id: "ORD-4820", date: "Feb 20", items: "Espresso x1", amount: 6.00, status: "completed" },
        { id: "ORD-4790", date: "Feb 16", items: "Cappuccino x2", amount: 12.00, status: "completed" },
    ],
    "Michael Chen": [
        { id: "ORD-4818", date: "Feb 20", items: "Iced Latte x2", amount: 18.50, status: "refunded" },
        { id: "ORD-4760", date: "Feb 12", items: "Cold Brew x1, Muffin x1", amount: 11.00, status: "completed" },
    ],
    "Lisa Park": [
        { id: "ORD-4816", date: "Feb 20", items: "Matcha Latte x1, Cookie x2", amount: 14.00, status: "completed" },
    ],
    "Tom Richards": [
        { id: "ORD-4815", date: "Feb 20", items: "Espresso x2, Toast x1", amount: 19.00, status: "completed" },
    ],
}

// ── New Customer Form types ────────────────────────────────────────────────────
interface NewCustomerForm {
    name: string
    email: string
    phone: string
    tier: string
    notes: string
}

const TIERS = ["Bronze", "Silver", "Gold", "Platinum"]

export function CustomerSection() {
    const [showModal, setShowModal] = useState(false)
    const [showHistoryModal, setShowHistoryModal] = useState(false)
    const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null)
    const [form, setForm] = useState<NewCustomerForm>({
        name: "", email: "", phone: "", tier: "Bronze", notes: ""
    })
    const [saved, setSaved] = useState(false)

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setSaved(true)
        setTimeout(() => {
            setShowModal(false)
            setSaved(false)
            setForm({ name: "", email: "", phone: "", tier: "Bronze", notes: "" })
        }, 1400)
    }

    function openHistory(name: string) {
        setSelectedCustomer(name)
        setShowHistoryModal(true)
    }

    const history = selectedCustomer ? (customerHistory[selectedCustomer] ?? []) : []

    return (
        <div className="space-y-8">
            {/* ── New KPI Cards ── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: "Total Members", value: customerData.loyaltyStats.totalMembers.toLocaleString(), icon: Users, color: "text-blue-600", bg: "bg-blue-50", sub: "Loyalty program" },
                    { label: "New This Month", value: customerKPIs.newThisMonth.toLocaleString(), icon: UserPlus, color: "text-emerald-600", bg: "bg-emerald-50", sub: "↑ vs last month" },
                    { label: "Returning Rate", value: customerKPIs.returningRate, icon: UserCheck, color: "text-purple-600", bg: "bg-purple-50", sub: "Customer loyalty" },
                    { label: "Customer Lifetime Value", value: `$${customerKPIs.ltv.replace("$", "")}`, icon: TrendingUp, color: "text-amber-600", bg: "bg-amber-50", sub: "Avg CLV" },
                ].map(({ label, value, icon: Icon, color, bg, sub }) => (
                    <Card key={label} className="hover:shadow-md transition-all duration-200 border-slate-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-slate-600">{label}</CardTitle>
                            <div className={`p-1.5 rounded-lg ${bg}`}><Icon className={`h-4 w-4 ${color}`} /></div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">{value}</div>
                            <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* ── Customer Segmentation (Active/Inactive/Churned) + Loyalty Tiers ── */}
            <div className="grid gap-4 lg:grid-cols-7">
                <Card className="col-span-3 shadow-sm">
                    <CardHeader>
                        <CardTitle>Customer Segments</CardTitle>
                        <CardDescription>Active, Inactive, and Churned customers</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={customerStatus} cx="50%" cy="50%"
                                        innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                                        {customerStatus.map((_, i) => (
                                            <Cell key={i} fill={SEGMENT_COLORS[i % SEGMENT_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex justify-center gap-4 mt-2 flex-wrap">
                            {customerStatus.map((seg, i) => (
                                <div key={seg.name} className="flex items-center text-sm gap-1.5">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: SEGMENT_COLORS[i] }} />
                                    <span className="text-slate-600">{seg.name}:</span>
                                    <span className="font-bold text-slate-900">{seg.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-3 gap-2 mt-4">
                            <div className="text-center p-2 rounded-lg bg-emerald-50 border border-emerald-100">
                                <UserCheck className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
                                <div className="text-xs font-bold text-emerald-800">Active</div>
                                <div className="text-sm font-black text-emerald-700">1,200</div>
                            </div>
                            <div className="text-center p-2 rounded-lg bg-amber-50 border border-amber-100">
                                <AlertTriangle className="h-4 w-4 text-amber-600 mx-auto mb-1" />
                                <div className="text-xs font-bold text-amber-800">Inactive</div>
                                <div className="text-sm font-black text-amber-700">450</div>
                            </div>
                            <div className="text-center p-2 rounded-lg bg-red-50 border border-red-100">
                                <UserX className="h-4 w-4 text-red-600 mx-auto mb-1" />
                                <div className="text-xs font-bold text-red-800">Churned</div>
                                <div className="text-sm font-black text-red-700">150</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-4 shadow-sm">
                    <CardHeader>
                        <CardTitle>Loyalty Tier Breakdown</CardTitle>
                        <CardDescription>Members by loyalty status</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={customerData.loyaltyTiers} layout="vertical" barSize={22}>
                                    <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis type="category" dataKey="tier" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={60} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                    <Bar dataKey="count" name="Members" radius={[0, 6, 6, 0]}
                                        fill="#3b82f6"
                                        label={{ position: "right", fontSize: 11, fill: "#64748b" }}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── New vs Repeat trend ── */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>New vs Repeat Customer Trend</CardTitle>
                    <CardDescription>Monthly breakdown over the last 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-[260px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={customerData.repeatTrend}>
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                <Legend />
                                <Bar dataKey="repeat" name="Repeat" fill="#3b82f6" radius={[4, 4, 0, 0]} stackId="a" />
                                <Bar dataKey="new" name="New" fill="#10b981" radius={[4, 4, 0, 0]} stackId="a" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* ── Customer Leaderboard ── */}
            <Card className="shadow-sm border-yellow-100">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <Trophy className="h-5 w-5 text-yellow-500" />
                            Customer Leaderboard
                        </CardTitle>
                        <CardDescription>Top customers ranked by total spend this month</CardDescription>
                    </div>
                    <Button
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 gap-1.5"
                        onClick={() => setShowModal(true)}
                        id="add-customer-btn"
                    >
                        <UserPlus className="h-4 w-4" />
                        Add Customer
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Rank</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead className="text-right">Visits</TableHead>
                                <TableHead className="text-right">Total Spent</TableHead>
                                <TableHead>Tier</TableHead>
                                <TableHead className="text-right">Loyalty Pts</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customerData.topCustomers.map((c, i) => (
                                <TableRow key={c.name} className="hover:bg-slate-50/50 transition-colors">
                                    <TableCell>
                                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-yellow-100 text-yellow-700" :
                                            i === 1 ? "bg-slate-200 text-slate-600" :
                                                i === 2 ? "bg-orange-100 text-orange-700" :
                                                    "bg-slate-100 text-slate-500"
                                            }`}>
                                            {i === 0 ? <Star className="h-3.5 w-3.5" /> : i + 1}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-semibold">{c.name}</TableCell>
                                    <TableCell className="text-right">{c.visits}</TableCell>
                                    <TableCell className="text-right font-bold text-slate-900">${c.totalSpent}</TableCell>
                                    <TableCell>
                                        <Badge className={`${tierBg[c.tier]} border-none hover:${tierBg[c.tier]} text-xs`}>
                                            {c.tier}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(c.points / 500) * 100}%` }} />
                                            </div>
                                            <span className="text-xs font-medium text-slate-700">{c.points}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="h-7 px-2 text-blue-600 hover:bg-blue-50"
                                            onClick={() => openHistory(c.name)}
                                        >
                                            <History className="h-3.5 w-3.5 mr-1" />
                                            View History
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* ── At-Risk Customers ── */}
            <Card className="shadow-sm border-amber-100">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>At-Risk Customers</CardTitle>
                        <CardDescription>Inactive customers who need re-engagement</CardDescription>
                    </div>
                    <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50 gap-1 flex items-center">
                        <AlertTriangle className="h-3 w-3" /> {customerData.atRiskCustomers.length} at risk
                    </Badge>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead>Last Visit</TableHead>
                                <TableHead>Alert Reason</TableHead>
                                <TableHead>Spend Level</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customerData.atRiskCustomers.map((c) => (
                                <TableRow key={c.name}>
                                    <TableCell className="font-semibold">{c.name}</TableCell>
                                    <TableCell>
                                        <span className={c.daysInactive >= 15 ? "text-red-600 font-medium" : "text-amber-600 font-medium"}>
                                            {c.lastVisit}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="text-slate-500 border-slate-200 font-normal text-xs">
                                            {c.reason}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={c.spendPattern === "High"
                                            ? "bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100"
                                            : "bg-blue-100 text-blue-700 border-none hover:bg-blue-100"
                                        }>{c.spendPattern}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className="h-8 px-2 text-slate-600 hover:bg-slate-100"
                                                onClick={() => openHistory(c.name)}
                                            >
                                                <History className="h-3.5 w-3.5 mr-1" />
                                                History
                                            </Button>
                                            <Button size="sm" variant="outline" className="h-8 gap-1.5 border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300">
                                                <Mail className="h-3 w-3" />
                                                Send Offer
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* ── Referral Tracking ── */}
            <Card className="shadow-sm border-purple-100">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Share2 className="h-5 w-5 text-purple-500" />
                        Referral Tracking
                    </CardTitle>
                    <CardDescription>Track which customers bring in new customers via referrals</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Ref ID</TableHead>
                                <TableHead>Referrer</TableHead>
                                <TableHead>Referred Customer</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Reward</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {referralTracking.map((ref) => (
                                <TableRow key={ref.id}>
                                    <TableCell className="font-mono text-xs text-slate-500">{ref.id}</TableCell>
                                    <TableCell className="font-semibold">{ref.referrer}</TableCell>
                                    <TableCell className="text-slate-600">{ref.referred}</TableCell>
                                    <TableCell>
                                        <Badge className={ref.status === "completed"
                                            ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-none"
                                            : "bg-amber-100 text-amber-700 hover:bg-amber-100 border-none"
                                        }>
                                            {ref.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-semibold text-purple-700">{ref.reward}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="mt-4 p-3 rounded-xl bg-purple-50 border border-purple-100 text-sm text-purple-800">
                        <strong>2 active referrals</strong> — 1 completed, 1 pending conversion. Total rewards issued: $10 Credit + Free Coffee.
                    </div>
                </CardContent>
            </Card>



            {/* ── View History Modal ── */}
            {showHistoryModal && selectedCustomer && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-slate-700 to-slate-600">
                            <div className="flex items-center gap-2 text-white">
                                <History className="h-5 w-5" />
                                <h3 className="font-semibold text-lg">Order History — {selectedCustomer}</h3>
                            </div>
                            <button
                                onClick={() => { setShowHistoryModal(false); setSelectedCustomer(null) }}
                                className="text-white/80 hover:text-white hover:bg-white/20 rounded-lg p-1 transition-all"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="px-6 py-5 overflow-auto max-h-96">
                            {history.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Order ID</TableHead>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Items</TableHead>
                                            <TableHead className="text-right">Amount</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {history.map((h) => (
                                            <TableRow key={h.id}>
                                                <TableCell className="font-mono text-xs text-slate-500">{h.id}</TableCell>
                                                <TableCell className="text-sm text-slate-600">{h.date}</TableCell>
                                                <TableCell className="text-xs text-slate-600 max-w-[160px] truncate">{h.items}</TableCell>
                                                <TableCell className="text-right font-semibold">${h.amount.toFixed(2)}</TableCell>
                                                <TableCell>
                                                    <Badge className={
                                                        h.status === "completed" ? "bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100" :
                                                            h.status === "refunded" ? "bg-red-100 text-red-700 border-none hover:bg-red-100" :
                                                                "bg-amber-100 text-amber-700 border-none hover:bg-amber-100"
                                                    }>
                                                        {h.status}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <div className="text-center py-8 text-slate-400">
                                    <History className="h-10 w-10 mx-auto mb-2 opacity-30" />
                                    <p className="text-sm">No history found for this customer.</p>
                                </div>
                            )}
                        </div>
                        <div className="px-6 pb-4 flex justify-end">
                            <Button variant="outline" onClick={() => { setShowHistoryModal(false); setSelectedCustomer(null) }}>
                                Close
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Add New Customer Modal ── */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-600 to-blue-500">
                            <div className="flex items-center gap-2 text-white">
                                <UserPlus className="h-5 w-5" />
                                <h3 className="font-semibold text-lg">Add New Customer</h3>
                            </div>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-white/80 hover:text-white hover:bg-white/20 rounded-lg p-1 transition-all"
                                id="close-modal-btn"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Full Name <span className="text-red-500">*</span></label>
                                <input id="customer-name" type="text" required value={form.name}
                                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    placeholder="e.g. Jane Doe"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Email Address</label>
                                <input id="customer-email" type="email" value={form.email}
                                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                    placeholder="jane@example.com"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                <input id="customer-phone" type="tel" value={form.phone}
                                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                                    placeholder="+977 98XXXXXXXX"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Loyalty Tier</label>
                                <select id="customer-tier" value={form.tier}
                                    onChange={e => setForm(f => ({ ...f, tier: e.target.value }))}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                                >
                                    {TIERS.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Notes</label>
                                <textarea id="customer-notes" value={form.notes}
                                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                                    placeholder="Any special preferences or notes..."
                                    rows={3}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="button" variant="outline" className="flex-1" onClick={() => setShowModal(false)} id="cancel-customer-btn">
                                    Cancel
                                </Button>
                                <Button type="submit" id="save-customer-btn"
                                    className={`flex-1 transition-all duration-300 ${saved ? "bg-emerald-500 hover:bg-emerald-500" : "bg-blue-600 hover:bg-blue-700"}`}
                                >
                                    {saved ? "✓ Saved!" : "Add Customer"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
