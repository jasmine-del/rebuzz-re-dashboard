"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { overallTaxBurdenData } from "./data"

export function OverallTaxBurden() {
    const totalValue = overallTaxBurdenData.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Monthly Tax Burden</CardTitle>
                <CardDescription>Breakdown of monthly taxes vs retained profit</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row items-center gap-6 mt-4 p-4 rounded-xl bg-slate-50/50 border border-slate-100">
                    <div className="h-[250px] w-full sm:w-[250px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={overallTaxBurdenData}
                                    cx="50%" cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={3}
                                    dataKey="value"
                                >
                                    {overallTaxBurdenData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    formatter={(value: any) => `Rs ${value.toLocaleString()}`}
                                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px -2px rgb(0 0 0 / 0.1)" }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-xs text-slate-500 font-medium text-center">Monthly Tracked</span>
                            <span className="text-lg font-bold text-slate-800">Rs {(totalValue/1000).toFixed(0)}k</span>
                        </div>
                    </div>
                    
                    <div className="flex-1 w-full space-y-4">
                        {overallTaxBurdenData.map(item => {
                            const pct = (item.value / totalValue) * 100;
                            return (
                                <div key={item.name} className="flex flex-col gap-1">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                                            <span className="text-sm font-medium text-slate-700">{item.name}</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">{pct.toFixed(1)}%</span>
                                    </div>
                                    <p className="text-xs text-slate-500 ml-5">Rs {item.value.toLocaleString()}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
