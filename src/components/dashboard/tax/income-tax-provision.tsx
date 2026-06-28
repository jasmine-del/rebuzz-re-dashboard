"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { netProfitPreTax, incomeTaxProvision, afterTaxNetProfit, corporateIncomeRate, monthlyIncomeTaxProvision } from "./data"
import { ArrowRight, Info } from "lucide-react"

export function IncomeTaxProvision() {
    const effectiveMonthlyBurden = ((monthlyIncomeTaxProvision / netProfitPreTax) * 100).toFixed(1)

    return (
        <Card className="shadow-sm bg-gradient-to-br from-slate-900 to-slate-800 text-white border-slate-700">
            <CardHeader>
                <CardTitle className="text-slate-100">Income Tax Provision</CardTitle>
                <CardDescription className="text-slate-400">
                    Annual income tax estimate based on current month profit — accrued monthly for accurate reporting
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Flow diagram */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Pre-tax */}
                    <div className="flex-1 text-center p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/8 transition-colors">
                        <p className="text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Net Profit (Pre-tax)</p>
                        <p className="text-2xl font-bold text-white">Rs {netProfitPreTax.toLocaleString()}</p>
                        <p className="text-[10px] text-slate-500 mt-1">This month's earnings before tax</p>
                    </div>

                    <div className="hidden md:flex flex-col items-center gap-1">
                        <span className="text-slate-600 text-xs font-semibold">×{corporateIncomeRate}%</span>
                        <ArrowRight className="w-5 h-5 text-slate-600" />
                    </div>

                    {/* Tax Provision */}
                    <div className="flex-1 text-center p-4 rounded-2xl bg-white/5 border  border-white/10">
                        <p className="text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Annual Tax Rate</p>
                        <p className="text-2xl font-bold text-slate-100">{corporateIncomeRate}%</p>
                        <p className="text-[10px] text-slate-500 mt-1">Corporate income tax rate</p>
                    </div>

                    <div className="hidden md:flex flex-col items-center gap-1">
                        <span className="text-slate-600 text-xs font-semibold">=</span>
                        <ArrowRight className="w-5 h-5 text-slate-600" />
                    </div>

                    {/* After-tax */}
                    <div className="flex-1 text-center p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
                        <p className="text-xs font-medium text-emerald-400 mb-1 uppercase tracking-wide">Net Profit (After Tax)</p>
                        <p className="text-2xl font-bold text-emerald-400">Rs {afterTaxNetProfit.toLocaleString()}</p>
                        <p className="text-[10px] text-slate-500 mt-1">What you actually keep</p>
                    </div>
                </div>

                {/* Monthly accrual detail */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">Annual Provision</p>
                        <p className="text-lg font-bold text-white">Rs {incomeTaxProvision.toLocaleString()}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Total tax for the year if profit holds</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">Monthly Accrual</p>
                        <p className="text-lg font-bold text-amber-400">Rs {Math.round(monthlyIncomeTaxProvision).toLocaleString()}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Set aside each month to avoid surprises</p>
                    </div>
                </div>

                {/* Explainer */}
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2">
                    <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-400 leading-relaxed">
                        Income tax is calculated annually but provisioned monthly. This means Rs {Math.round(monthlyIncomeTaxProvision).toLocaleString()} is the tax cost of this month's profit — your actual payment is made in advance installments or at year-end filing.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
