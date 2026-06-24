"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { totalTaxCollected, totalTaxRemitted, taxOnRefundsData, outstandingTaxLiability, inputVat, vatRefunds } from "./data"
import { AlertTriangle, CheckCircle2 } from "lucide-react"

export function TaxReconciliation() {
    // Collected - Input VAT - Refunded - Remitted = Balance
    const calculatedBalance = totalTaxCollected - inputVat - vatRefunds - totalTaxRemitted;
    // We compare this against the theoretical outstanding liability to check for mismatches.
    const mismatchAmount = Math.abs(calculatedBalance - outstandingTaxLiability);
    const hasMismatch = mismatchAmount > 0;

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Tax Reconciliation</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="text-center flex-1">
                        <p className="text-xs font-semibold text-slate-500 mb-1 uppercase">Collected</p>
                        <p className="text-lg font-bold text-slate-900">Rs {totalTaxCollected.toLocaleString()}</p>
                    </div>
                    <span className="text-slate-300 font-bold text-xl">−</span>
                    <div className="text-center flex-1">
                        <p className="text-xs font-semibold text-slate-500 mb-1 uppercase">Input VAT</p>
                        <p className="text-lg font-bold text-slate-900">Rs {inputVat.toLocaleString()}</p>
                    </div>
                    <span className="text-slate-300 font-bold text-xl">−</span>
                    <div className="text-center flex-1">
                        <p className="text-xs font-semibold text-slate-500 mb-1 uppercase">Refunds</p>
                        <p className="text-lg font-bold text-slate-900">Rs {vatRefunds.toFixed(2)}</p>
                    </div>
                    <span className="text-slate-300 font-bold text-xl">−</span>
                    <div className="text-center flex-1">
                        <p className="text-xs font-semibold text-slate-500 mb-1 uppercase">Remitted</p>
                        <p className="text-lg font-bold text-slate-900">Rs {totalTaxRemitted.toLocaleString()}</p>
                    </div>
                    <span className="text-slate-300 font-bold text-xl">=</span>
                    <div className="text-center flex-1 p-2 rounded-lg bg-white border border-slate-200 shadow-sm">
                        <p className="text-xs font-semibold text-slate-500 mb-1 uppercase">True Balance</p>
                        <p className="text-xl font-extrabold text-blue-600">Rs {calculatedBalance.toFixed(2)}</p>
                    </div>
                </div>

                {hasMismatch ? (
                    <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-amber-800">Reconciliation Mismatch Detected</p>
                            <p className="text-xs text-amber-700 mt-1">
                                The computed balance differs from the stated liability by <strong className="font-bold">Rs {mismatchAmount.toFixed(2)}</strong>. This is likely due to unprocessed refund tax credits. Please review audit logs.
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="mt-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-emerald-800">Accounts Reconciled</p>
                            <p className="text-xs text-emerald-700 mt-1">Collected tax matches remittances and current liabilities.</p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
