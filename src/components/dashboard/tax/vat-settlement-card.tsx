"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { totalTaxCollected, inputVat, vatRefunds, netVatPayable } from "./data"
import { CalendarDays, ArrowRight } from "lucide-react"

export function VatSettlementCard() {
    return (
        <Card className="shadow-sm border-blue-100">
            <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="text-blue-900">What you actually owe</CardTitle>
                        <CardDescription>VAT Settlement Band</CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        <CalendarDays className="w-3 h-3 mr-1.5" />
                        Due: 25 Falgun 2082
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 mt-2">
                    
                    <div className="flex flex-1 items-center justify-between w-full">
                        <div className="text-center">
                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Collected</p>
                            <p className="text-xl font-bold text-slate-900">Rs {totalTaxCollected.toLocaleString()}</p>
                        </div>
                        <div className="text-slate-300 font-black text-xl">−</div>
                        
                        <div className="text-center">
                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Input VAT</p>
                            <p className="text-xl font-bold text-slate-900">Rs {inputVat.toLocaleString()}</p>
                        </div>
                        <div className="text-slate-300 font-black text-xl">−</div>

                        <div className="text-center">
                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Refund</p>
                            <p className="text-xl font-bold text-slate-900">Rs {vatRefunds.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center text-blue-300 px-2">
                        <ArrowRight className="w-6 h-6" />
                    </div>
                    
                    <div className="bg-blue-600 text-white p-4 rounded-xl shadow-md w-full md:w-auto text-center shrink-0">
                        <p className="text-blue-100 text-xs font-semibold uppercase tracking-wider mb-0.5">Net VAT Payable</p>
                        <p className="text-2xl font-black">Rs {netVatPayable.toLocaleString()}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
