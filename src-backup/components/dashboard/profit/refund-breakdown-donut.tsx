"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { refundData } from "./data"

export function RefundBreakdownDonut() {
    const totalLost = refundData.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Refund Breakdown</CardTitle>
                <CardDescription>Value lost by refund reason</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="h-[200px] w-[200px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={refundData}
                                    cx="50%" cy="50%"
                                    innerRadius={60}
                                    outerRadius={85}
                                    paddingAngle={2}
                                    dataKey="value"
                                >
                                    {refundData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    formatter={(value: any) => `$${value}`}
                                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px -2px rgb(0 0 0 / 0.1)" }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-xs text-slate-500 font-medium">Total Lost</span>
                            <span className="text-xl font-bold text-red-600">${totalLost}</span>
                        </div>
                    </div>
                    
                    <div className="flex-1 w-full space-y-3">
                        {refundData.map(reason => (
                            <div key={reason.reason} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: reason.color }} />
                                    <span className="text-sm text-slate-700">{reason.reason} <span className="text-xs text-slate-400">({reason.count})</span></span>
                                </div>
                                <span className="text-sm font-semibold text-slate-900">${reason.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
