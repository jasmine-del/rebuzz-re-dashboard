"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { salesSplitData, grossRevenue } from "./data"

export function TaxableExemptSplit() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Taxable vs Exempt Sales</CardTitle>
                <CardDescription>Portion of total sales subject to tax</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row items-center gap-6 mt-4">
                    <div className="h-[200px] w-[200px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={salesSplitData}
                                    cx="50%" cy="50%"
                                    innerRadius={65}
                                    outerRadius={90}
                                    paddingAngle={3}
                                    dataKey="value"
                                >
                                    {salesSplitData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    formatter={(value: any) => `$${value.toLocaleString()}`}
                                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px -2px rgb(0 0 0 / 0.1)" }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-xs text-slate-500 font-medium">Total Sales</span>
                            <span className="text-xl font-bold text-slate-800">Rs {(grossRevenue/1000).toFixed(0)}k</span>
                        </div>
                    </div>
                    
                    <div className="flex-1 w-full space-y-4">
                        {salesSplitData.map(item => {
                            const pct = (item.value / grossRevenue) * 100;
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
                        <div className="pt-2 mt-2 border-t border-slate-100">
                            <p className="text-[11px] text-amber-600 bg-amber-50 p-2 rounded-md font-medium">
                                Note: There is no 5% tier in Nepal. Goods are either Standard (13%) or Exempt (0%).
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
