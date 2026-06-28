"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { kpiData } from "./data"
import { ArrowUpIcon, ArrowDownIcon } from "lucide-react"

export function SmartKPIs() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kpiData.map((kpi, idx) => {
                const isPositiveChange = kpi.change > 0;
                // For refunds, change > 0 is bad, change < 0 is good. So color logic needs to account for this.
                const isGood = kpi.isPositiveIndicator ? isPositiveChange : !isPositiveChange;
                const changeColor = isGood ? "text-emerald-600" : "text-red-600";
                
                // Sparkline generation (very simple SVG polyline)
                const min = Math.min(...kpi.sparkline);
                const max = Math.max(...kpi.sparkline);
                const range = max - min || 1;
                const points = kpi.sparkline.map((val, i) => {
                    const x = (i / (kpi.sparkline.length - 1)) * 100;
                    const y = 100 - ((val - min) / range) * 100;
                    return `${x},${y}`;
                }).join(" ");

                return (
                    <Card key={idx} className="hover:shadow-md transition-all border-slate-200">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-slate-600">{kpi.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">{kpi.value}</div>
                            <div className="mt-2 flex items-center justify-between">
                                <div className="flex flex-col">
                                    <div className={`flex items-center text-xs font-semibold ${changeColor}`}>
                                        {isPositiveChange ? <ArrowUpIcon className="h-3 w-3 mr-1" /> : <ArrowDownIcon className="h-3 w-3 mr-1" />}
                                        {Math.abs(kpi.change)}%
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-0.5">vs last month</span>
                                </div>
                                <div className="w-16 h-8">
                                    <svg viewBox="0 -10 100 120" preserveAspectRatio="none" className="w-full h-full">
                                        <polyline
                                            fill="none"
                                            stroke={isGood ? "#10b981" : "#ef4444"}
                                            strokeWidth="8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            points={points}
                                        />
                                    </svg>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    )
}
