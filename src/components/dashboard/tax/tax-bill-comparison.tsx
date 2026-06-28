"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { thisMonthVsLastMonth, netVatPayable, lastMonthData, grossRevenue, totalTaxCollected, incomeTaxProvision } from "./data"
import { ArrowUpRight, ArrowDownRight, Lightbulb } from "lucide-react"

export function TaxBillComparison() {
    const { vatBillChange, vatBillChangePct, revenueChange, revenueChangePct, reason } = thisMonthVsLastMonth

    const items = [
        {
            label: "Total Sales",
            thisMonth: grossRevenue,
            lastMonth: lastMonthData.grossRevenue,
            change: revenueChange,
            changePct: revenueChangePct,
            unit: "Rs",
            isGoodWhenUp: true,
        },
        {
            label: "Output VAT (Collected)",
            thisMonth: totalTaxCollected,
            lastMonth: lastMonthData.totalTaxCollected,
            change: totalTaxCollected - lastMonthData.totalTaxCollected,
            changePct: ((totalTaxCollected - lastMonthData.totalTaxCollected) / lastMonthData.totalTaxCollected) * 100,
            unit: "Rs",
            isGoodWhenUp: false,
        },
        {
            label: "Input VAT (Credited)",
            thisMonth: 54600,
            lastMonth: lastMonthData.inputVat,
            change: 54600 - lastMonthData.inputVat,
            changePct: ((54600 - lastMonthData.inputVat) / lastMonthData.inputVat) * 100,
            unit: "Rs",
            isGoodWhenUp: true,
        },
        {
            label: "Net VAT Bill",
            thisMonth: netVatPayable,
            lastMonth: lastMonthData.netVatPayable,
            change: vatBillChange,
            changePct: vatBillChangePct,
            unit: "Rs",
            isGoodWhenUp: false,
        },
        {
            label: "Income Tax Provision",
            thisMonth: incomeTaxProvision,
            lastMonth: lastMonthData.incomeTaxProvision,
            change: incomeTaxProvision - lastMonthData.incomeTaxProvision,
            changePct: ((incomeTaxProvision - lastMonthData.incomeTaxProvision) / lastMonthData.incomeTaxProvision) * 100,
            unit: "Rs",
            isGoodWhenUp: false,
        },
    ]

    return (
        <Card className="shadow-sm border-slate-200 bg-gradient-to-br from-white to-slate-50/50">
            <CardHeader className="pb-3">
                <CardTitle className="text-slate-900 text-base">
                    Why This Month's Bill Differs From Last Month
                </CardTitle>
                <p className="text-xs text-slate-500 mt-1">
                    Line-by-line comparison: Magh 2082 vs Poush 2082
                </p>
            </CardHeader>
            <CardContent className="space-y-3">
                {items.map((item) => {
                    const isUp = item.change > 0
                    const isGood = item.isGoodWhenUp ? isUp : !isUp
                    const changeColor = isGood ? "text-emerald-600" : "text-red-500"
                    const ArrowIcon = isUp ? ArrowUpRight : ArrowDownRight

                    return (
                        <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-100 hover:border-slate-200 transition-colors">
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-slate-700 truncate">{item.label}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[10px] text-slate-400">Last: Rs {item.lastMonth.toLocaleString()}</span>
                                    <span className="text-[10px] text-slate-300">→</span>
                                    <span className="text-[10px] font-semibold text-slate-600">Now: Rs {item.thisMonth.toLocaleString()}</span>
                                </div>
                            </div>
                            <div className={`flex items-center gap-0.5 font-bold text-sm shrink-0 ${changeColor}`}>
                                <ArrowIcon className="w-3.5 h-3.5" />
                                <span>{Math.abs(item.changePct).toFixed(1)}%</span>
                            </div>
                        </div>
                    )
                })}

                {/* AI-style explainer */}
                <div className="mt-2 p-4 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-3">
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                        <p className="text-xs font-semibold text-amber-800 mb-1">Why did the bill change?</p>
                        <p className="text-xs text-amber-700 leading-relaxed">{reason}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
