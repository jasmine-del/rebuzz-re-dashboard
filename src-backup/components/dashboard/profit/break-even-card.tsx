"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { profitBaseStats } from "./data"

export function BreakEvenCard() {
    // Break-even formula: Fixed Costs / Contribution Margin Ratio
    // CM Ratio = (Revenue - Variable Costs) / Revenue
    // Let's assume COGS + portion of labor + supplies are variable. For simplicity, let's say Variable Costs = COGS + 50% Labor + Supplies
    const variableCosts = 22000 + (11000 * 0.5) + 570; // Mock derived variable costs
    const cmRatio = (profitBaseStats.grossRevenue - variableCosts) / profitBaseStats.grossRevenue;
    
    // Fixed Costs = Rent + Utilities + Marketing + Maintenance + 50% Labor
    const fixedCosts = 3000 + 1500 + 2000 + 500 + (11000 * 0.5);

    const breakEvenRevenue = fixedCosts / cmRatio;
    const currentRevenue = profitBaseStats.grossRevenue;
    const marginOfSafety = currentRevenue - breakEvenRevenue;
    const marginOfSafetyPct = (marginOfSafety / currentRevenue) * 100;

    const progressPct = Math.min((currentRevenue / (breakEvenRevenue * 1.5)) * 100, 100);
    const breakEvenMarkerPct = (breakEvenRevenue / (breakEvenRevenue * 1.5)) * 100;

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Break-even & Margin of Safety</CardTitle>
                <CardDescription>How much revenue is required to cover all costs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">Break-even Point</p>
                        <p className="text-2xl font-bold text-slate-900">${Math.round(breakEvenRevenue).toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-medium text-slate-500 mb-1">Margin of Safety</p>
                        <p className="text-2xl font-bold text-emerald-600">{marginOfSafetyPct.toFixed(1)}%</p>
                    </div>
                </div>

                <div className="relative pt-6 pb-2">
                    {/* Marker for Break-even */}
                    <div 
                        className="absolute top-0 w-0.5 h-full bg-slate-400 z-10"
                        style={{ left: `${breakEvenMarkerPct}%` }}
                    >
                        <div className="absolute -top-5 -left-8 w-16 text-center text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-white px-1">
                            Break-even
                        </div>
                    </div>

                    {/* Background track */}
                    <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex relative">
                        {/* Fill up to current revenue */}
                        <div 
                            className={`h-full rounded-full transition-all duration-1000 ${currentRevenue > breakEvenRevenue ? 'bg-emerald-500' : 'bg-amber-500'}`}
                            style={{ width: `${progressPct}%` }}
                        />
                    </div>
                    
                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                        <span>$0</span>
                        <span>Current: ${currentRevenue.toLocaleString()}</span>
                        <span>${Math.round(breakEvenRevenue * 1.5).toLocaleString()}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
