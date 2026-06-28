"use client"

import { StaffSection } from "@/components/dashboard/staff/staff-section"
import { Users2, UserPlus, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function StaffPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Staff Performance</h2>
                    <p className="text-slate-500">Monitor employee productivity and shift efficiency.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                        <Clock className="h-4 w-4 mr-2" />
                        Schedule
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <UserPlus className="h-4 w-4 mr-2" />
                        Manage Staff
                    </Button>
                </div>
            </div>

            <StaffSection />
        </div>
    )
}
