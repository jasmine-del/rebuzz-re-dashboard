"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { taxKpiData } from "./data"
import { ArrowUpIcon, ArrowDownIcon, Landmark } from "lucide-react"

export function TaxKPIs() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {taxKpiData.map((kpi, idx) => {
                const isPositiveChange = kpi.change > 0;
                // isGood determines if the change text is green or red
                const changeColor = kpi.isGood 
                    ? (isPositiveChange ? "text-emerald-600" : "text-red-600") 
                    : (isPositiveChange ? "text-red-600" : "text-emerald-600");
                
                // Sparkline generation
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
                            <CardTitle className="text-xs font-medium text-slate-600 line-clamp-1" title={kpi.title}>
                                {kpi.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900">{kpi.value}</div>
                            <div className="mt-2 flex items-center justify-between">
                                <div className="flex flex-col">
                                    <div className={`flex items-center text-[11px] font-semibold ${changeColor}`}>
                                        {isPositiveChange ? <ArrowUpIcon className="h-3 w-3 mr-0.5" /> : <ArrowDownIcon className="h-3 w-3 mr-0.5" />}
                                        {Math.abs(kpi.change)}%
                                    </div>
                                    <span className="text-[9px] text-slate-400 mt-0.5 uppercase tracking-wider">vs last mo</span>
                                </div>
                                <div className="w-12 h-6">
                                    <svg viewBox="0 -10 100 120" preserveAspectRatio="none" className="w-full h-full">
                                        <polyline
                                            fill="none"
                                            stroke={kpi.isGood ? "#10b981" : "#ef4444"}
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
