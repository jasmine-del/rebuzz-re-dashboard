"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { estimatedPaymentsData } from "./data"
import { CheckCircle2, Clock } from "lucide-react"

export function EstimatedPayments() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Estimated Tax Payments</CardTitle>
                <CardDescription>Quarterly schedule for income tax</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {estimatedPaymentsData.map((payment, idx) => {
                        const isPending = payment.status === "Pending";
                        const isPaid = payment.status === "Paid";
                        
                        return (
                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${isPaid ? 'bg-emerald-100' : isPending ? 'bg-amber-100' : 'bg-slate-200'}`}>
                                        {isPaid ? (
                                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                        ) : (
                                            <Clock className={`w-4 h-4 ${isPending ? 'text-amber-600' : 'text-slate-500'}`} />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">{payment.quarter} Estimate</p>
                                        <p className="text-xs text-slate-500">Due {payment.dueDate}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-slate-900">${payment.expected.toLocaleString()}</p>
                                    <p className={`text-[10px] font-semibold uppercase tracking-wider ${isPaid ? 'text-emerald-600' : isPending ? 'text-amber-600' : 'text-slate-400'}`}>
                                        {payment.status}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    )
}
