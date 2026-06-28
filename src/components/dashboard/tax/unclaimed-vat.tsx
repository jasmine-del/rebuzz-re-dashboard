"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { totalEligibleInputVat, inputVat, unclaimedInputVat } from "./data"
import { Wallet, Info } from "lucide-react"

export function UnclaimedVat() {
    const claimedPct = Math.round((inputVat / totalEligibleInputVat) * 100)

    return (
        <Card className="shadow-sm border-slate-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                    <Wallet className="h-5 w-5 text-emerald-600" />
                    VAT You Haven't Claimed Back
                </CardTitle>
                <CardDescription>VAT you paid suppliers but haven't recovered yet</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
                <div className="text-center py-2">
                    <p className="text-4xl font-bold text-emerald-600">Rs {unclaimedInputVat.toLocaleString()}</p>
                    <p className="text-xs text-slate-400 mt-1">still recoverable</p>
                </div>

                <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                        <span>Claimed: Rs {inputVat.toLocaleString()}</span>
                        <span>Eligible: Rs {totalEligibleInputVat.toLocaleString()}</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${claimedPct}%` }} />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1.5">{claimedPct}% of what you can claim has been claimed</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                    <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-600 leading-relaxed">
                        When you buy supplies, the VAT you pay can be claimed back to lower your bill — but only if the purchase is logged with a valid PAN bill. This is money you're owed but haven't collected. Find these invoices to recover it.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}