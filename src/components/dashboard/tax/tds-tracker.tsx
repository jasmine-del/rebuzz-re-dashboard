"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { tdsTrackerData } from "./data"
import { Building2, Calendar, CheckCircle2 } from "lucide-react"

export function TdsTracker() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-slate-500" />
                    TDS on Rent
                </CardTitle>
                <CardDescription>Track Tax Deducted at Source for rent payments</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-sm font-semibold text-slate-800">Monthly Rent Payment</p>
                            <p className="text-xs text-slate-500 mt-0.5">Base rent before TDS deduction</p>
                        </div>
                        <span className="font-bold text-slate-900">Rs {tdsTrackerData.rentAmount.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center justify-between py-3 border-y border-slate-200">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                                {tdsTrackerData.tdsRate}%
                            </div>
                            <span className="text-sm font-medium text-slate-700">TDS to Remit</span>
                        </div>
                        <span className="font-bold text-blue-600">Rs {tdsTrackerData.tdsAmount.toLocaleString()}</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 text-slate-600">
                            <Calendar className="w-4 h-4" />
                            <span>Due: <span className="font-medium text-slate-800">{tdsTrackerData.dueDate}</span></span>
                        </div>
                        {tdsTrackerData.status === "Pending" ? (
                            <span className="text-amber-600 font-medium bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">Pending Remittance</span>
                        ) : (
                            <span className="text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Remitted
                            </span>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
