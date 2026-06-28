"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { totalTaxCollected, totalTaxRemitted, outstandingTaxLiability } from "./data"
import { Badge } from "@/components/ui/badge"

export function LiabilityRemittanceTracker() {
    const remittedPct = (totalTaxRemitted / totalTaxCollected) * 100;
    
    return (
        <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div>
                    <CardTitle>Liability & Remittance Tracker</CardTitle>
                    <CardDescription>Collected tax vs remitted balance</CardDescription>
                </div>
                <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none shadow-none">
                    Pending Filing
                </Badge>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="space-y-6">
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-sm font-medium text-slate-500 mb-1">Total Collected</p>
                            <p className="text-2xl font-bold text-slate-900">${totalTaxCollected.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-medium text-slate-500 mb-1">Remitted</p>
                            <p className="text-xl font-bold text-blue-600">${totalTaxRemitted.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="relative pt-2 pb-2">
                        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex">
                            <div 
                                className="h-full bg-blue-500 transition-all duration-1000" 
                                style={{ width: `${remittedPct}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-xs font-semibold text-slate-400 mt-2">
                            <span>0%</span>
                            <span className="text-blue-500">{remittedPct.toFixed(1)}% Remitted</span>
                            <span>100%</span>
                        </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Outstanding Balance Due</span>
                        <span className="text-xl font-bold text-red-600">${outstandingTaxLiability.toLocaleString()}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
