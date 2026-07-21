"use client"

import { TaxSection } from "@/components/dashboard/tax/tax-section"
import { Landmark, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TaxPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Tax Management</h2>
                    <p className="text-slate-500">Track liabilities, expenses, and upcoming filings.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Landmark className="h-4 w-4 mr-2" />
                        File Return
                    </Button>
                </div>
            </div>

            <TaxSection />
        </div>
    )
}
