"use client"

import { InventorySection } from "@/components/dashboard/inventory/inventory-section"
import { Package, Plus, ClipboardList } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function InventoryPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Inventory Management</h2>
                    <p className="text-slate-500">Monitor stock levels and manage supply intake.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                        <ClipboardList className="h-4 w-4 mr-2" />
                        Audit Log
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Stock
                    </Button>
                </div>
            </div>

            <InventorySection />
        </div>
    )
}
