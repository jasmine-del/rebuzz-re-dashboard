"use client"

import { CustomerSection } from "@/components/dashboard/customers/customer-section"
import { Users, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CustomersPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Customer Analytics</h2>
                    <p className="text-slate-500">Insights into customer behavior and retention.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-2" />
                        Segments
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <UserPlus className="h-4 w-4 mr-2" />
                        New Customer
                    </Button>
                </div>
            </div>

            <CustomerSection />
        </div>
    )
}
