"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { tdsReceivableData } from "./data"
import { Receipt, CheckCircle2, Clock, Info } from "lucide-react"

const statusStyles: Record<string, string> = {
    "Claimable": "bg-amber-50 text-amber-700 border border-amber-200",
    "Claimed": "bg-emerald-50 text-emerald-700 border border-emerald-200",
}

export function TdsReceivable() {
    const { totalReceivable, claimedThisYear, pendingClaim, entries } = tdsReceivableData

    return (
        <Card className="shadow-sm border-blue-200/60 bg-gradient-to-br from-blue-50/30 to-white">
            <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-slate-900 text-base">
                            <Receipt className="w-4 h-4 text-blue-500" />
                            TDS Receivable
                        </CardTitle>
                        <CardDescription className="mt-1">
                            Tax Deducted at Source by your clients on payments made to your business
                        </CardDescription>
                    </div>
                    <div className="text-right shrink-0">
                        <p className="text-[10px] text-slate-400 uppercase">Pending Claim</p>
                        <p className="text-xl font-bold text-blue-600">Rs {(pendingClaim / 1000).toFixed(1)}k</p>
                    </div>
                </div>

                {/* Explainer */}
                <div className="mt-3 p-3 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-2">
                    <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700 leading-relaxed">
                        <strong>What is TDS Receivable?</strong> When clients pay you for services, they may deduct TDS (e.g., 15%) before making payment. That deducted amount belongs to you as a tax credit — you can claim it back when filing your income tax return.
                    </p>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Summary stats */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">Total Deducted</p>
                        <p className="text-base font-bold text-slate-900">Rs {(totalReceivable / 1000).toFixed(1)}k</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                        <p className="text-[10px] text-emerald-600 uppercase tracking-wide mb-1">Claimed</p>
                        <p className="text-base font-bold text-emerald-700">Rs {(claimedThisYear / 1000).toFixed(1)}k</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-amber-50 border border-amber-100">
                        <p className="text-[10px] text-amber-600 uppercase tracking-wide mb-1">Claimable</p>
                        <p className="text-base font-bold text-amber-700">Rs {(pendingClaim / 1000).toFixed(1)}k</p>
                    </div>
                </div>

                {/* Entry list */}
                <div className="space-y-2">
                    {entries.map((entry, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-100 hover:border-slate-200 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className={`p-1.5 rounded-lg ${entry.status === "Claimed" ? "bg-emerald-100" : "bg-amber-100"}`}>
                                    {entry.status === "Claimed"
                                        ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                        : <Clock className="w-3.5 h-3.5 text-amber-600" />}
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-800">{entry.source}</p>
                                    <p className="text-[10px] text-slate-400">{entry.deductedOn} · TDS @ {entry.tdsRate}%</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-bold text-slate-900">Rs {entry.amount.toLocaleString()}</p>
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusStyles[entry.status]}`}>
                                    {entry.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
