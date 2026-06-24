"use client"

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Receipt, Percent, Award } from "lucide-react"

const TAX_COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b"]

const taxData = {
    summary: {
        totalTaxCollected: 156000,
        taxRate: 13.0,
        lastMonth: 140400,
        netPayable: 99450,
        inputVat: 54600,
    },
    byCategory: [
        { category: "Coffee", taxable: 600000, tax: 78000, rate: "13%" },
        { category: "Food", taxable: 400000, tax: 52000, rate: "13%" },
        { category: "Retail", taxable: 200000, tax: 26000, rate: "13%" },
        { category: "Beverages", taxable: 0, tax: 0, rate: "Exempt" },
        { category: "Bakery", taxable: 300000, tax: 39000, rate: "13%" },
    ],
    monthly: [
        { month: "Bhadra", tax: 90000 },
        { month: "Ashoj", tax: 95000 },
        { month: "Kartik", tax: 100000 },
        { month: "Mangsir", tax: 102000 },
        { month: "Poush", tax: 98000 },
        { month: "Magh", tax: 99450 },
    ],
    pieData: [
        { name: "Coffee", value: 78000 },
        { name: "Food", value: 52000 },
        { name: "Retail", value: 26000 },
        { name: "Other", value: 0 },
    ],
}

export function VatOverview() {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-3">
                <div className="h-5 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-transparent" />
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">VAT Overview</h3>
                <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-900 text-white">
                <p className="text-sm font-semibold text-indigo-200 mb-1">Nepal VAT — 13% Standard Rate</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                    VAT is charged at 13% on all taxable sales. Your business collects it on behalf of IRD (Inland Revenue Department). After deducting input VAT from your purchases, you remit the net amount. Exempt categories (e.g. basic foods) are charged 0%.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: "Output VAT Collected", value: `Rs ${taxData.summary.totalTaxCollected.toLocaleString()}`, icon: Receipt, color: "text-blue-600", bg: "bg-blue-50", sub: `vs Rs ${taxData.summary.lastMonth.toLocaleString()} last month` },
                    { label: "VAT Rate (Standard)", value: `${taxData.summary.taxRate}%`, icon: Percent, color: "text-indigo-600", bg: "bg-indigo-50", sub: "Nepal standard VAT rate" },
                    { label: "Input VAT Credited", value: `Rs ${taxData.summary.inputVat.toLocaleString()}`, icon: Award, color: "text-emerald-600", bg: "bg-emerald-50", sub: "VAT on purchases — offsets your bill" },
                    { label: "Net VAT Payable", value: `Rs ${taxData.summary.netPayable.toLocaleString()}`, icon: Receipt, color: "text-amber-600", bg: "bg-amber-50", sub: "Output VAT minus Input VAT" },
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

            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>VAT by Category</CardTitle>
                        <CardDescription>VAT collected per product category this month (13% on taxable, 0% on exempt)</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Category</TableHead>
                                    <TableHead className="text-right">Taxable Revenue</TableHead>
                                    <TableHead className="text-right">VAT Rate</TableHead>
                                    <TableHead className="text-right">VAT Collected</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {taxData.byCategory.map((row) => (
                                    <TableRow key={row.category}>
                                        <TableCell className="font-medium">{row.category}</TableCell>
                                        <TableCell className="text-right text-slate-600">Rs {row.taxable.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant="outline" className={row.rate === "Exempt" ? "text-slate-400 border-slate-200" : "text-blue-600 border-blue-200"}>{row.rate}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right font-bold text-slate-900">Rs {row.tax.toLocaleString()}</TableCell>
                                    </TableRow>
                                ))}
                                <TableRow className="border-t-2 border-slate-200">
                                    <TableCell className="font-bold text-slate-800">Total</TableCell>
                                    <TableCell className="text-right font-bold text-slate-800">
                                        Rs {taxData.byCategory.reduce((s, r) => s + r.taxable, 0).toLocaleString()}
                                    </TableCell>
                                    <TableCell />
                                    <TableCell className="text-right font-bold text-blue-600 text-base">
                                        Rs {taxData.byCategory.reduce((s, r) => s + r.tax, 0).toLocaleString()}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Monthly Net VAT Trend</CardTitle>
                        <CardDescription>Net VAT payable to IRD over the last 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[260px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={taxData.monthly}>
                                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `Rs ${(v / 1000).toFixed(0)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <Tooltip
                                        contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                        formatter={(v) => [`Rs ${Number(v).toLocaleString()}`, "Net VAT Payable"]}
                                    />
                                    <Bar dataKey="tax" name="Net VAT Payable" fill="#6366f1" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-2">
                            {taxData.pieData.filter(d => d.value > 0).map((item, i) => (
                                <div key={item.name} className="flex items-center gap-2 text-xs text-slate-600">
                                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: TAX_COLORS[i] }} />
                                    <span>{item.name}:</span>
                                    <span className="font-semibold text-slate-800">Rs {item.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}