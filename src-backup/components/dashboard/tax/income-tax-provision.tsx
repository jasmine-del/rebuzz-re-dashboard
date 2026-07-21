"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { netProfitPreTax, incomeTaxProvision, afterTaxNetProfit } from "./data"
import { taxConfig } from "./config"
import { ArrowRight } from "lucide-react"

export function IncomeTaxProvision() {
    return (
        <Card className="shadow-sm bg-slate-900 text-white border-slate-800">
            <CardHeader>
                <CardTitle className="text-slate-200">Income Tax Provision</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Pre-tax */}
                    <div className="flex-1 text-center md:text-left">
                        <p className="text-sm font-medium text-slate-400 mb-1">Net Profit (Pre-tax)</p>
                        <p className="text-3xl font-bold text-white">${netProfitPreTax.toLocaleString()}</p>
                    </div>

                    <div className="hidden md:flex text-slate-600">
                        <ArrowRight className="w-6 h-6" />
                    </div>

                    {/* Tax Provision */}
                    <div className="flex-1 text-center p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                        <p className="text-sm font-medium text-slate-400 mb-1">Income Tax ({taxConfig.businessTax.corporateIncomeRate}%)</p>
                        <p className="text-2xl font-bold text-red-400">-${incomeTaxProvision.toLocaleString()}</p>
                    </div>

                    <div className="hidden md:flex text-slate-600">
                        <ArrowRight className="w-6 h-6" />
                    </div>

                    {/* After-tax */}
                    <div className="flex-1 text-center md:text-right">
                        <p className="text-sm font-medium text-slate-400 mb-1">Net Profit (After-tax)</p>
                        <p className="text-3xl font-bold text-emerald-400">${afterTaxNetProfit.toLocaleString()}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
