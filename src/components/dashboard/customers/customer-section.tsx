"use client"

import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
    LineChart, Line
} from "recharts"
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle
} from "@/components/ui/card"
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, AlertTriangle, Award, Users, Gift } from "lucide-react"
import { customerData } from "@/lib/mock-data"

const PIE_COLORS = ["#3b82f6", "#10b981"]
const TIER_COLORS: Record<string, string> = {
    Bronze: "#cd7f32",
    Silver: "#94a3b8",
    Gold: "#f0b429",
    Platinum: "#8b5cf6",
}

const tierBg: Record<string, string> = {
    Bronze: "bg-orange-100 text-orange-800",
    Silver: "bg-slate-200 text-slate-700",
    Gold: "bg-yellow-100 text-yellow-800",
    Platinum: "bg-purple-100 text-purple-800",
}

export function CustomerSection() {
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
                <CardHeader>
                    <CardTitle>Top Customers & Loyalty Points</CardTitle>
                    <CardDescription>Highest value contributors this month</CardDescription>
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
        </div>
    )
}
