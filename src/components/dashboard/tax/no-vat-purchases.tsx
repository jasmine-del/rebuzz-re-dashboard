"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { exemptPurchaseData } from "./data"
import { ShoppingBag, Info } from "lucide-react"

export function NoVatPurchases() {
    const { totalPurchases, exemptPurchases, taxablePurchases } = exemptPurchaseData
    const exemptPct = Math.round((exemptPurchases / totalPurchases) * 100)

    return (
        <Card className="shadow-sm border-slate-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                    <ShoppingBag className="h-5 w-5 text-indigo-600" />
                    Purchases With No VAT to Claim
                </CardTitle>
                <CardDescription>Tax-free items you bought — nothing to recover on these</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
                <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <p className="text-[11px] text-slate-400 uppercase tracking-wide mb-1">No-VAT purchases</p>
                        <p className="text-xl font-bold text-indigo-600">Rs {exemptPurchases.toLocaleString()}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{exemptPct}% of all buying</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <p className="text-[11px] text-slate-400 uppercase tracking-wide mb-1">Taxable purchases</p>
                        <p className="text-xl font-bold text-slate-700">Rs {taxablePurchases.toLocaleString()}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">VAT claimable on these</p>
                    </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                    <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-600 leading-relaxed">
                        Tax-free items (like basic foods) have no VAT — which sounds good, but it means there's nothing to claim back on them. If you sell them prepared at 13%, your real cost is a bit higher than it looks, since you couldn't recover VAT on the ingredients.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}