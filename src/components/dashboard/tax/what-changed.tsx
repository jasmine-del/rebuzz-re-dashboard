"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { thisMonthVsLastMonth, netVatPayable, lastMonthData } from "./data"
import { TrendingUp, TrendingDown, Info } from "lucide-react"

export function WhatChanged() {
    const { vatBillChange, vatBillChangePct, reason } = thisMonthVsLastMonth
    const wentUp = vatBillChange > 0

    return (
        <Card className="shadow-sm border-slate-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                    {wentUp ? <TrendingUp className="h-5 w-5 text-amber-600" /> : <TrendingDown className="h-5 w-5 text-emerald-600" />}
                    What Changed & Why
                </CardTitle>
                <CardDescription>Your VAT bill this month compared to last</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
                {/* The comparison */}
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Last month</p>
                        <p className="text-lg font-semibold text-slate-500">Rs {lastMonthData.netVatPayable.toLocaleString()}</p>
                    </div>
                    <div className="text-center pb-1">
                        <span className={`inline-flex items-center gap-1 text-sm font-bold px-2.5 py-1 rounded-full ${wentUp ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"
                            }`}>
                            {wentUp ? "▲" : "▼"} Rs {Math.abs(vatBillChange).toLocaleString()} ({vatBillChangePct.toFixed(1)}%)
                        </span>
                    </div>

                    <div className="bg-blue-600 text-white p-5 rounded-xl shadow-md w-full md:w-auto text-center shrink-0">
                        <p className="text-blue-100 text-xs font-semibold uppercase tracking-wider mb-1">Net VAT Payable</p>
                        <p className="text-4xl font-black tracking-tight">Rs {netVatPayable.toLocaleString()}</p>
                    </div>

                </div>

                {/* The why */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                    <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                        <p className="text-xs font-semibold text-slate-700 mb-1">Why it changed</p>
                        <p className="text-sm text-slate-600 leading-relaxed">{reason}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}