"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { unclaimedInputVat, inputVat, totalEligibleInputVat, effectiveInputVatRate } from "./data"
import { AlertTriangle, Info } from "lucide-react"

export function UnclaimedInputVat() {
    const claimedPct = (inputVat / totalEligibleInputVat) * 100
    const unclaimedPct = 100 - claimedPct

    return (
        <Card className="shadow-sm border-amber-200/60 bg-gradient-to-br from-amber-50/40 to-white">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-slate-900 text-base">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Unclaimed Input VAT
                </CardTitle>
                <CardDescription>
                    VAT credits you are eligible for but haven't claimed yet — this is money left on the table
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Progress bar */}
                <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                        <span>Claimed</span>
                        <span>Unclaimed</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden flex">
                        <div
                            className="h-full bg-emerald-500 rounded-l-full transition-all"
                            style={{ width: `${claimedPct}%` }}
                        />
                        <div
                            className="h-full bg-amber-400 rounded-r-full transition-all"
                            style={{ width: `${unclaimedPct}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-xs font-semibold mt-1">
                        <span className="text-emerald-600">{claimedPct.toFixed(0)}% — Rs {inputVat.toLocaleString()}</span>
                        <span className="text-amber-600">{unclaimedPct.toFixed(0)}% — Rs {unclaimedInputVat.toLocaleString()}</span>
                    </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">Eligible</p>
                        <p className="text-base font-bold text-slate-900">Rs {(totalEligibleInputVat / 1000).toFixed(1)}k</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                        <p className="text-[10px] text-emerald-600 uppercase tracking-wide mb-1">Claimed</p>
                        <p className="text-base font-bold text-emerald-700">Rs {(inputVat / 1000).toFixed(1)}k</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-amber-50 border border-amber-100">
                        <p className="text-[10px] text-amber-600 uppercase tracking-wide mb-1">Unclaimed</p>
                        <p className="text-base font-bold text-amber-700">Rs {(unclaimedInputVat / 1000).toFixed(1)}k</p>
                    </div>
                </div>

                {/* Explainer */}
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-2">
                    <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700 leading-relaxed">
                        <strong>What this means:</strong> You have Rs {unclaimedInputVat.toLocaleString()} in VAT you paid on purchases that could reduce your IRD bill. Ensure all supplier invoices with VAT are properly recorded and submitted with your VAT return.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
