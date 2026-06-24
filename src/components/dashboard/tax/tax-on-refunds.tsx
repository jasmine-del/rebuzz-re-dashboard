"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { taxOnRefundsData } from "./data"
import { RefreshCcw } from "lucide-react"

export function TaxOnRefunds() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Tax on Refunds</CardTitle>
                <CardDescription>Tax reversed for returned items</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-red-50/50 rounded-xl border border-red-100">
                        <div className="flex items-center gap-2 mb-2">
                            <RefreshCcw className="w-4 h-4 text-red-400" />
                            <span className="text-xs font-semibold text-slate-500">Refunded Value</span>
                        </div>
                        <p className="text-xl font-bold text-slate-900">Rs {taxOnRefundsData.refundValue.toLocaleString()}</p>
                        <p className="text-xs text-slate-400 mt-1">{taxOnRefundsData.refundCount} transactions</p>
                    </div>

                    <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="w-4 h-4 flex items-center justify-center rounded-full bg-emerald-200 text-emerald-700 text-[10px] font-bold">T</span>
                            <span className="text-xs font-semibold text-slate-500">Tax Reversed</span>
                        </div>
                        <p className="text-xl font-bold text-emerald-600">-Rs {taxOnRefundsData.taxReversed.toFixed(2)}</p>
                        <p className="text-xs text-slate-400 mt-1">Deducted from liability</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
