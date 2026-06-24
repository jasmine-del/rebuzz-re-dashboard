"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { vatTrendData } from "./data"
import { ArrowDownUp } from "lucide-react"

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 text-sm min-w-[220px]">
                <p className="font-bold text-slate-800 mb-3">{label}</p>
                {payload.map((p: any) => (
                    <div key={p.name} className="flex items-center justify-between gap-4 mb-1.5">
                        <span className="flex items-center gap-1.5 text-slate-500 text-xs">
                            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: p.color }} />
                            {p.name}
                        </span>
                        <span className="font-semibold text-slate-800">Rs {Number(p.value).toLocaleString()}</span>
                    </div>
                ))}
                {payload.length >= 2 && (
                    <div className="mt-2 pt-2 border-t border-slate-100">
                        <p className="text-[10px] text-slate-400">Gap = what you owe IRD this month</p>
                    </div>
                )}
            </div>
        )
    }
    return null
}

export function VatInputOutputTrend() {
    const latest = vatTrendData[vatTrendData.length - 1]
    const recoveryRate = ((latest.inputVat / latest.outputVat) * 100).toFixed(1)

    return (
        <Card className="shadow-sm border-slate-200 bg-gradient-to-br from-white to-slate-50/50">
            <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-slate-900">
                            <ArrowDownUp className="w-4 h-4 text-violet-500" />
                            Input vs Output VAT Trend
                        </CardTitle>
                        <CardDescription className="mt-1">
                            Monthly comparison of VAT collected from customers vs VAT paid on purchases
                        </CardDescription>
                    </div>
                    <div className="text-right shrink-0">
                        <p className="text-[11px] text-slate-400 uppercase tracking-wide">Input Recovery</p>
                        <p className="text-lg font-bold text-violet-600">{recoveryRate}%</p>
                        <p className="text-[10px] text-slate-400">of output VAT</p>
                    </div>
                </div>

                {/* Plain language explainer */}
                <div className="mt-3 p-3 rounded-xl bg-violet-50 border border-violet-100">
                    <p className="text-xs text-violet-700 leading-relaxed">
                        <span className="font-semibold">Simple explanation:</span> The blue bars show VAT you collect from customers. The green bars show VAT you can recover from your own purchases. The gap (red line) is the net amount you pay to IRD.
                    </p>
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-[280px] mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={vatTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }} />
                            <Bar dataKey="outputVat" name="Output VAT (Collected)" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={18} opacity={0.85} />
                            <Bar dataKey="inputVat" name="Input VAT (Credited)" fill="#10b981" radius={[4, 4, 0, 0]} barSize={18} opacity={0.85} />
                            <Line type="monotone" dataKey="netPayable" name="Net Payable to IRD" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 4, fill: "#ef4444" }} strokeDasharray="0" />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
