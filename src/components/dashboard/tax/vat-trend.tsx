"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { vatTrendData } from "./data"
import { Info } from "lucide-react"

export function VatTrend() {
    return (
        <Card className="shadow-sm border-slate-200">
            <CardHeader>
                <CardTitle className="text-slate-900">Input vs Output VAT Trend</CardTitle>
                <CardDescription>How much VAT you collect vs reclaim, over 6 months</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={vatTrendData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `Rs ${(v / 1000).toFixed(0)}k`} />
                            <Tooltip
                                contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                formatter={(v) => `Rs ${Number(v).toLocaleString()}`}
                            />
                            <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
                            <Line type="monotone" dataKey="outputVat" name="Output VAT (collected)" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3 }} />
                            <Line type="monotone" dataKey="inputVat" name="Input VAT (reclaimed)" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
                            <Line type="monotone" dataKey="netPayable" name="Net Payable" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 4" dot={{ r: 3 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                    <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-600 leading-relaxed">
                        The gap between the blue (collected) and green (reclaimed) lines is what you owe IRD — the amber line. If input VAT ever jumps closer to output, either purchases rose or something's worth checking.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}