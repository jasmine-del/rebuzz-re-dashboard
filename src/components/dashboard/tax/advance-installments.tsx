"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { estimatedPaymentsData } from "./data"
import { CalendarDays, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function AdvanceInstallments() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Advance Income Tax Installments</CardTitle>
                <CardDescription>Poush, Chaitra, and Ashad scheduled payments</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {estimatedPaymentsData.map((item, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50">
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-bold text-slate-800">{item.quarter}</span>
                                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider text-slate-500">{item.percent}% paid so far</Badge>
                                    {item.status === "Paid" && (
                                        <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 ml-2">Paid</Badge>
                                    )}
                                    {item.status === "Pending" && (
                                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 ml-2">Pending</Badge>
                                    )}
                                </div>
                                <div className="flex items-center text-xs text-slate-500 gap-1.5">
                                    <CalendarDays className="w-3.5 h-3.5" /> Due: {item.dueDate}
                                </div>
                            </div>

                            <div className="flex items-end sm:items-center gap-4 justify-between sm:justify-end w-full sm:w-auto">
                                <div className="text-left sm:text-right">
                                    <p className="text-xs text-slate-500 font-medium mb-0.5">Est. Amount</p>
                                    <p className="text-lg font-bold text-slate-900">Rs {item.expected.toLocaleString()}</p>
                                </div>

                                {item.status === "Paid" ? (
                                    <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span className="text-sm font-bold">Rs {item.paid.toLocaleString()}</span>
                                    </div>
                                ) : (
                                    <div className="h-10 w-24 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center">
                                        <span className="text-xs text-slate-400 font-medium">Awaiting</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
