"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { vat20Summary } from "./data"
import { Download, FileText, CheckCircle2 } from "lucide-react"

export function Vat20Summary() {
    return (
        <Card className="shadow-sm border-slate-200 h-full flex flex-col">
            <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4 rounded-t-xl">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-slate-900 flex items-center gap-2">
                            <FileText className="h-5 w-5 text-blue-600" />
                            VAT-20 Return Summary
                        </CardTitle>
                        <CardDescription className="mt-1">IRD Tax Return Form Preview</CardDescription>
                    </div>
                    <div className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full uppercase tracking-wider flex items-center gap-1.5 border border-emerald-200 shadow-sm">
                        <CheckCircle2 className="w-3 h-3" /> Ready to File
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6 flex-1">

                <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">1. Sales (Output)</h4>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Taxable Sales (Standard Rate)</span>
                        <span className="font-semibold text-slate-900">Rs {vat20Summary.taxableSales.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Exempt Sales</span>
                        <span className="font-semibold text-slate-900">Rs {vat20Summary.exemptSales.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-100">
                        <span className="font-medium text-slate-800">Total Output VAT Collected</span>
                        <span className="font-bold text-blue-600">Rs {vat20Summary.outputVat.toLocaleString()}</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">2. Purchases (Input)</h4>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Input VAT Paid on Purchases</span>
                        <span className="font-semibold text-slate-900">Rs {vat20Summary.inputVat.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">VAT Refunds Claimed</span>
                        <span className="font-semibold text-slate-900">Rs {vat20Summary.vatRefunds.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-100">
                        <span className="font-medium text-slate-800">Total Deductible VAT</span>
                        <span className="font-bold text-emerald-600">Rs {(vat20Summary.inputVat + vat20Summary.vatRefunds).toLocaleString()}</span>
                    </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mt-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-0.5">3. Final Settlement</p>
                            <p className="text-sm font-medium text-blue-600">Net VAT Payable to IRD</p>
                        </div>
                        <span className="text-xl font-black text-blue-900">Rs {vat20Summary.netPayable.toLocaleString()}</span>
                    </div>
                </div>

            </CardContent>
            <CardFooter className="pt-0 pb-6 px-6">
                <Button className="w-full bg-slate-900 hover:bg-slate-800" size="lg">
                    <Download className="w-4 h-4 mr-2" />
                    Download Draft VAT-20
                </Button>
            </CardFooter>
        </Card>
    )
}
