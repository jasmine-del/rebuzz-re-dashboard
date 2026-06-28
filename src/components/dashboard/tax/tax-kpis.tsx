"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { taxKpiData } from "./data"
import { ArrowUpIcon, ArrowDownIcon, Info } from "lucide-react"
import { useState } from "react"

export function TaxKPIs() {
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {taxKpiData.map((kpi, idx) => {
                const isPositiveChange = kpi.change > 0;
                const changeColor = kpi.isGood
                    ? (isPositiveChange ? "text-emerald-600" : "text-red-600")
                    : (isPositiveChange ? "text-red-600" : "text-emerald-600");

                const cardBg = kpi.isGood
                    ? (isPositiveChange ? "from-emerald-50/50 to-white" : "from-red-50/30 to-white")
                    : (isPositiveChange ? "from-red-50/30 to-white" : "from-emerald-50/30 to-white");

                // Sparkline generation
                const min = Math.min(...kpi.sparkline);
                const max = Math.max(...kpi.sparkline);
                const range = max - min || 1;
                const points = kpi.sparkline.map((val, i) => {
                    const x = (i / (kpi.sparkline.length - 1)) * 100;
                    const y = 100 - ((val - min) / range) * 100;
                    return `${x},${y}`;
                }).join(" ");

                const strokeColor = kpi.isGood
                    ? (isPositiveChange ? "#10b981" : "#ef4444")
                    : (isPositiveChange ? "#ef4444" : "#10b981");

                return (
                    <Card
                        key={idx}
                        className={`hover:shadow-lg transition-all duration-200 border-slate-200 bg-gradient-to-br ${cardBg} relative overflow-hidden cursor-default group`}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                    >
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-4">
                            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider line-clamp-1" title={kpi.title}>
                                {kpi.title}
                            </CardTitle>
                            <Info className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-400 transition-colors shrink-0" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-900 tracking-tight">{kpi.value}</div>
                            <div className="mt-3 flex items-center justify-between">
                                <div className="flex flex-col">
                                    <div className={`flex items-center text-[11px] font-bold ${changeColor}`}>
                                        {isPositiveChange ? <ArrowUpIcon className="h-3 w-3 mr-0.5" /> : <ArrowDownIcon className="h-3 w-3 mr-0.5" />}
                                        {Math.abs(kpi.change)}%
                                    </div>
                                    <span className="text-[9px] text-slate-400 mt-0.5 uppercase tracking-wider">vs last month</span>
                                </div>
                                <div className="w-16 h-8">
                                    <svg viewBox="0 -10 100 120" preserveAspectRatio="none" className="w-full h-full">
                                        <polyline
                                            fill="none"
                                            stroke={strokeColor}
                                            strokeWidth="8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            points={points}
                                        />
                                    </svg>
                                </div>
                            </div>
                        </CardContent>

                        {/* Hover tooltip explainer */}
                        {hoveredIdx === idx && (
                            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-[inherit] p-4 flex items-center justify-center animate-in fade-in duration-150">
                                <p className="text-xs text-slate-600 leading-relaxed text-center">{kpi.explainer}</p>
                            </div>
                        )}
                    </Card>
                )
            })}
        </div>
    )
}
