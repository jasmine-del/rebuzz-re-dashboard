"use client"

import { grossRevenue, totalTaxCollected, netVatPayable, incomeTaxProvision, tdsTrackerData, netProfitPreTax, afterTaxNetProfit, inputVat } from "./data"
import { TrendingUp, TrendingDown, ShieldCheck, AlertCircle } from "lucide-react"

export function TaxOverviewBanner() {
    const totalMonthlyTaxBurden = netVatPayable + (incomeTaxProvision / 12) + tdsTrackerData.tdsAmount
    const effectiveRate = (totalMonthlyTaxBurden / grossRevenue) * 100
    const vatRecoveryRate = (inputVat / totalTaxCollected) * 100

    const stats = [
        {
            label: "Total Sales",
            value: `Rs ${(grossRevenue / 1000).toFixed(0)}k`,
            sub: "This month",
            icon: TrendingUp,
            color: "text-blue-600",
            bg: "bg-blue-50",
            border: "border-blue-100",
        },
        {
            label: "Net VAT Payable",
            value: `Rs ${(netVatPayable / 1000).toFixed(1)}k`,
            sub: "Owed to IRD",
            icon: AlertCircle,
            color: "text-amber-600",
            bg: "bg-amber-50",
            border: "border-amber-100",
        },
        {
            label: "VAT Recovery Rate",
            value: `${vatRecoveryRate.toFixed(0)}%`,
            sub: "Input vs Output",
            icon: ShieldCheck,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            border: "border-emerald-100",
        },
        {
            label: "Income Tax (Monthly)",
            value: `Rs ${Math.round(incomeTaxProvision / 12).toLocaleString()}`,
            sub: "25% rate, accrued",
            icon: TrendingDown,
            color: "text-red-500",
            bg: "bg-red-50",
            border: "border-red-100",
        },
        {
            label: "Net Profit After All Tax",
            value: `Rs ${Math.round(afterTaxNetProfit / 12).toLocaleString()}`,
            sub: "Monthly take-home",
            icon: TrendingUp,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            border: "border-emerald-100",
        },
    ]

    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900 via-slate-900 to-violet-900 p-6 md:p-8">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-indigo-500/10 blur-3xl" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-violet-500/10 blur-3xl" />
            </div>

            <div className="relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-white">Tax Overview — Magh 2082</h2>
                        <p className="text-slate-400 text-sm mt-1">
                            Your complete tax position at a glance. All figures are for the current fiscal month.
                        </p>
                    </div>
                    <div className="shrink-0 text-right">
                        <p className="text-[11px] text-slate-400 uppercase tracking-wider">Effective Tax Rate</p>
                        <p className="text-3xl font-extrabold text-white">{effectiveRate.toFixed(1)}%</p>
                        <p className="text-[10px] text-slate-400">of total revenue</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {stats.map((s) => {
                        const Icon = s.icon
                        return (
                            <div key={s.label} className="bg-white/8 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/12 transition-all">
                                <div className={`w-7 h-7 rounded-lg ${s.bg} ${s.border} border flex items-center justify-center mb-3`}>
                                    <Icon className={`w-3.5 h-3.5 ${s.color}`} />
                                </div>
                                <p className="text-xs text-slate-400 leading-tight mb-1">{s.label}</p>
                                <p className="text-base font-bold text-white leading-tight">{s.value}</p>
                                <p className="text-[10px] text-slate-500 mt-0.5">{s.sub}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
