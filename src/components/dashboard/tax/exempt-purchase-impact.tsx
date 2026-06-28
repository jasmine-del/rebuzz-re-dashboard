"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { exemptPurchaseData } from "./data"
import { ShoppingBag, Info, AlertCircle } from "lucide-react"

export function ExemptPurchaseImpact() {
    const { totalPurchases, exemptPurchases, taxablePurchases, note } = exemptPurchaseData
    const exemptPct = (exemptPurchases / totalPurchases) * 100
    const taxablePct = (taxablePurchases / totalPurchases) * 100
    const potentialInputVat = taxablePurchases * 0.13
    const actualInputVat = potentialInputVat // assume all taxable purchases have valid invoices

    return (
        <Card className="shadow-sm border-rose-200/60 bg-gradient-to-br from-rose-50/30 to-white">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-slate-900 text-base">
                    <ShoppingBag className="w-4 h-4 text-rose-500" />
                    Exempt Purchase Impact
                </CardTitle>
                <CardDescription>
                    How exempt purchases affect your input VAT recovery and overall tax position
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Purchase breakdown bars */}
                <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                        <span>Taxable Purchases</span>
                        <span>Exempt Purchases</span>
                    </div>
                    <div className="h-4 bg-slate-100 rounded-full overflow-hidden flex gap-0.5">
                        <div
                            className="h-full bg-indigo-400 rounded-l-full transition-all"
                            style={{ width: `${taxablePct}%` }}
                        />
                        <div
                            className="h-full bg-rose-300 rounded-r-full transition-all"
                            style={{ width: `${exemptPct}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-xs font-semibold mt-1">
                        <span className="text-indigo-600">{taxablePct.toFixed(0)}% · Rs {taxablePurchases.toLocaleString()}</span>
                        <span className="text-rose-500">{exemptPct.toFixed(0)}% · Rs {exemptPurchases.toLocaleString()}</span>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">Total Purchases</p>
                        <p className="text-base font-bold text-slate-900">Rs {totalPurchases.toLocaleString()}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100">
                        <p className="text-[10px] text-indigo-600 uppercase tracking-wide mb-1">Input VAT Available</p>
                        <p className="text-base font-bold text-indigo-700">Rs {actualInputVat.toLocaleString()}</p>
                    </div>
                </div>

                {/* Alert */}
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-rose-700 leading-relaxed">{note}</p>
                </div>

                {/* Explainer */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2">
                    <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-500 leading-relaxed">
                        <strong className="text-slate-600">Why it matters:</strong> Only purchases subject to VAT generate input VAT credits. Buying exempt items (certain foods, medicines) means no tax credit — try sourcing from VAT-registered suppliers where possible.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
