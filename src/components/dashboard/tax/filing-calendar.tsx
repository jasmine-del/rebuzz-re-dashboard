"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { filingCalendarData } from "./data"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, AlertCircle, CheckCircle2 } from "lucide-react"

export function FilingCalendar() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Filing Calendar</CardTitle>
                <CardDescription>Tax filing and payment calendar with BS dates</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="mb-4 bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                        <h4 className="text-sm font-semibold text-amber-800">1 Filing Upcoming</h4>
                        <p className="text-xs text-amber-700 mt-1">Magh 2082 VAT return is due on 25 Falgun 2082. File before the deadline to avoid a late fee of Rs 1,000 or 0.05% per day.</p>
                    </div>
                </div>
                <div className="space-y-4">
                    {filingCalendarData.map((item, idx) => {
                        const isPending = item.status === "Pending";
                        const isFiled = item.status === "Filed";
                        
                        return (
                            <div key={idx} className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                                <div className="mt-0.5">
                                    {isFiled ? (
                                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                    ) : (
                                        <AlertCircle className="h-5 w-5 text-amber-500" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="text-sm font-semibold text-slate-900 truncate">
                                            {item.type} - {item.period}
                                        </p>
                                        <Badge variant={isFiled ? "outline" : "default"} className={isFiled ? "text-slate-500" : "bg-amber-100 text-amber-800 hover:bg-amber-100"}>
                                            {item.status}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center text-xs text-slate-500 gap-4">
                                        <span className="flex items-center gap-1.5">
                                            <CalendarDays className="h-3.5 w-3.5" />
                                            Due: {item.dueDate}
                                        </span>
                                        <span className="font-medium text-slate-700">
                                            Est: Rs {item.amount.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    )
}
