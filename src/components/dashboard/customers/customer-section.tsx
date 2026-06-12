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
import { Mail, AlertTriangle, Award, Users, Gift, X, UserPlus, Receipt, Percent } from "lucide-react"
import { customerData } from "@/lib/mock-data"

const PIE_COLORS = ["#3b82f6", "#10b981"]
const TAX_COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b"]

const tierBg: Record<string, string> = {
    Bronze: "bg-orange-100 text-orange-800",
    Silver: "bg-slate-200 text-slate-700",
    Gold: "bg-yellow-100 text-yellow-800",
    Platinum: "bg-purple-100 text-purple-800",
}

// ── Tax Data ──────────────────────────────────────────────────────────────────
const taxData = {
    summary: {
        totalTaxCollected: 11205,
        taxRate: 9.0,
        lastMonth: 9870,
        growth: "+13.5%",
    },
    byCategory: [
        { category: "Coffee", taxable: 52000, tax: 4680, rate: "9%" },
        { category: "Food", taxable: 28000, tax: 2520, rate: "9%" },
        { category: "Retail", taxable: 18000, tax: 1620, rate: "9%" },
        { category: "Beverages", taxable: 12000, tax: 1080, rate: "9%" },
        { category: "Alcohol", taxable: 14500, tax: 1305, rate: "9%" },
    ],
    monthly: [
        { month: "Sep", tax: 8550 },
        { month: "Oct", tax: 10080 },
        { month: "Nov", tax: 9720 },
        { month: "Dec", tax: 12060 },
        { month: "Jan", tax: 10620 },
        { month: "Feb", tax: 11205 },
    ],
    pieData: [
        { name: "Coffee", value: 4680 },
        { name: "Food", value: 2520 },
        { name: "Retail", value: 1620 },
        { name: "Other", value: 2385 },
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

    return (
        <div className="space-y-8">
            {/* ── Loyalty KPIs ── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: "Total Members", value: customerData.loyaltyStats.totalMembers.toLocaleString(), icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
                    { label: "Active This Month", value: customerData.loyaltyStats.activeThisMonth.toLocaleString(), icon: Award, color: "text-emerald-600", bg: "bg-emerald-50" },
                    { label: "Points Redeemed", value: customerData.loyaltyStats.pointsRedeemed.toLocaleString(), icon: Gift, color: "text-purple-600", bg: "bg-purple-50" },
                    { label: "Avg Points / Member", value: customerData.loyaltyStats.avgPointsPerMember.toString(), icon: Award, color: "text-amber-600", bg: "bg-amber-50" },
                ].map(({ label, value, icon: Icon, color, bg }) => (
                    <Card key={label} className="hover:shadow-md transition-all duration-200 border-slate-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-slate-600">{label}</CardTitle>
                            <div className={`p-1.5 rounded-lg ${bg}`}><Icon className={`h-4 w-4 ${color}`} /></div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">{value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* ── Pie + Loyalty Tiers ── */}
            <div className="grid gap-4 lg:grid-cols-7">
                <Card className="col-span-3 shadow-sm">
                    <CardHeader>
                        <CardTitle>Customer Segmentation</CardTitle>
                        <CardDescription>New vs Repeat customer distribution</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={customerData.newVsRepeat} cx="50%" cy="50%"
                                        innerRadius={60} outerRadius={85} paddingAngle={4} dataKey="value">
                                        {customerData.newVsRepeat.map((_, i) => (
                                            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex justify-center gap-6 mt-2">
                            {customerData.newVsRepeat.map((item, i) => (
                                <div key={item.name} className="flex items-center text-sm">
                                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: PIE_COLORS[i] }} />
                                    <span className="text-slate-600">{item.name}:</span>
                                    <span className="font-bold ml-1 text-slate-900">{item.value}</span>
                                </div>
                            ))}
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

            {/* ── Repeat vs New trend ── */}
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
                                <TableHead className="text-right">Action</TableHead>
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
                                        <Button size="sm" variant="outline" className="h-8 gap-1.5 border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300">
                                            <Mail className="h-3 w-3" />
                                            Send Offer
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* ── Top Customers ── */}
            <Card className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Top Customers &amp; Loyalty Points</CardTitle>
                        <CardDescription>Highest value contributors this month</CardDescription>
                    </div>
                    <Button
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 gap-1.5"
                        onClick={() => setShowModal(true)}
                        id="add-customer-btn"
                    >
                        <UserPlus className="h-4 w-4" />
                        Add New Customer
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead className="text-right">Visits</TableHead>
                                <TableHead className="text-right">Total Spent</TableHead>
                                <TableHead>Tier</TableHead>
                                <TableHead className="text-right">Loyalty Points</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customerData.topCustomers.map((c, i) => (
                                <TableRow key={c.name}>
                                    <TableCell className="text-slate-400 font-medium">{i + 1}</TableCell>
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
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* ── Taxes Section ── */}
            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <Receipt className="h-5 w-5 text-slate-500" />
                    <h3 className="text-xl font-bold text-slate-900">Tax Overview</h3>
                </div>

                {/* Tax KPI cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        { label: "Total Tax Collected", value: `$${taxData.summary.totalTaxCollected.toLocaleString()}`, icon: Receipt, color: "text-blue-600", bg: "bg-blue-50", sub: `vs $${taxData.summary.lastMonth.toLocaleString()} last month` },
                        { label: "Effective Tax Rate", value: `${taxData.summary.taxRate}%`, icon: Percent, color: "text-purple-600", bg: "bg-purple-50", sub: "Applied across all categories" },
                        { label: "MoM Growth", value: taxData.summary.growth, icon: Award, color: "text-emerald-600", bg: "bg-emerald-50", sub: "Tax collected increase" },
                        { label: "Taxable Revenue", value: "$124,500", icon: Receipt, color: "text-amber-600", bg: "bg-amber-50", sub: "Total taxable sales this month" },
                    ].map(({ label, value, icon: Icon, color, bg, sub }) => (
                        <Card key={label} className="hover:shadow-md transition-all border-slate-200">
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

                {/* Tax Charts */}
                <div className="grid gap-4 lg:grid-cols-2">
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Tax by Category</CardTitle>
                            <CardDescription>Tax collected per product category this month</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Category</TableHead>
                                        <TableHead className="text-right">Taxable Revenue</TableHead>
                                        <TableHead className="text-right">Tax Rate</TableHead>
                                        <TableHead className="text-right">Tax Collected</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {taxData.byCategory.map((row) => (
                                        <TableRow key={row.category}>
                                            <TableCell className="font-medium">{row.category}</TableCell>
                                            <TableCell className="text-right text-slate-600">${row.taxable.toLocaleString()}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant="outline" className="text-blue-600 border-blue-200">{row.rate}</Badge>
                                            </TableCell>
                                            <TableCell className="text-right font-bold text-slate-900">${row.tax.toLocaleString()}</TableCell>
                                        </TableRow>
                                    ))}
                                    <TableRow className="border-t-2 border-slate-200">
                                        <TableCell className="font-bold text-slate-800">Total</TableCell>
                                        <TableCell className="text-right font-bold text-slate-800">
                                            ${taxData.byCategory.reduce((s, r) => s + r.taxable, 0).toLocaleString()}
                                        </TableCell>
                                        <TableCell />
                                        <TableCell className="text-right font-bold text-blue-600 text-base">
                                            ${taxData.byCategory.reduce((s, r) => s + r.tax, 0).toLocaleString()}
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Monthly Tax Trend</CardTitle>
                            <CardDescription>Tax collected over the last 6 months</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[260px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={taxData.monthly}>
                                        <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                        <Tooltip
                                            contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                            formatter={(v) => [`$${Number(v).toLocaleString()}`, "Tax Collected"]}
                                        />
                                        <Bar dataKey="tax" name="Tax Collected" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Tax distribution mini-pie legend */}
                            <div className="mt-4 grid grid-cols-2 gap-2">
                                {taxData.pieData.map((item, i) => (
                                    <div key={item.name} className="flex items-center gap-2 text-xs text-slate-600">
                                        <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: TAX_COLORS[i] }} />
                                        <span>{item.name}:</span>
                                        <span className="font-semibold text-slate-800">${item.value.toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>


            {/* ── Add New Customer Modal ── */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        {/* Header */}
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

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Full Name <span className="text-red-500">*</span></label>
                                <input
                                    id="customer-name"
                                    type="text"
                                    required
                                    value={form.name}
                                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    placeholder="e.g. Jane Doe"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Email Address</label>
                                <input
                                    id="customer-email"
                                    type="email"
                                    value={form.email}
                                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                    placeholder="jane@example.com"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                <input
                                    id="customer-phone"
                                    type="tel"
                                    value={form.phone}
                                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                                    placeholder="+1 (555) 000-0000"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Loyalty Tier</label>
                                <select
                                    id="customer-tier"
                                    value={form.tier}
                                    onChange={e => setForm(f => ({ ...f, tier: e.target.value }))}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                                >
                                    {TIERS.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Notes</label>
                                <textarea
                                    id="customer-notes"
                                    value={form.notes}
                                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                                    placeholder="Any special preferences or notes..."
                                    rows={3}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                />
                            </div>

                            <div className="flex gap-3 pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() => setShowModal(false)}
                                    id="cancel-customer-btn"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    id="save-customer-btn"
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
