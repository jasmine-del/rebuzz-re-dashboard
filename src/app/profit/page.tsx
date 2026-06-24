"use client"

import { ProfitSection } from "@/components/dashboard/profit/profit-section"
import { BarChart3, TrendingUp, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProfitPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Income vs Expense</h2>
                    <p className="text-slate-500">Financial health and margin analysis.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Statement
                    </Button>
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Optimize Margins
                    </Button>
                </div>
            </div>

            <ProfitSection />
        </div>
    )
}
