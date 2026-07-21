"use client"

import { SalesPerformanceSection } from "@/components/dashboard/sales/sales-section"
import { Calendar, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"

export default function SalesPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Sales & Revenue</h2>
                    <p className="text-slate-500">Detailed breakdown of your store&apos;s financial performance.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="flex items-center bg-white border rounded-md px-3 py-1 text-sm shadow-sm">
                        <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                        <span className="text-slate-600 font-medium">Oct 12, 2023 - Oct 19, 2023</span>
                    </div>
                    <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                    </Button>
                </div>
            </div>

            <div className="flex items-center justify-between border-b pb-4">
                <h3 className="text-lg font-semibold text-slate-800">Performance Metrics</h3>
                <Select defaultValue="week">
                    <SelectTrigger className="h-8 w-[120px] text-xs">
                        <SelectValue placeholder="Period" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="day">Past 24h</SelectItem>
                        <SelectItem value="week">Past Week</SelectItem>
                        <SelectItem value="month">Past Month</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <SalesPerformanceSection />
        </div>
    )
}
