"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { unitEconomicsData } from "./data"
import { ShoppingBag, ShoppingCart, Tag, UserCheck } from "lucide-react"

export function UnitEconomicsCards() {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Unit Economics</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                            <ShoppingCart className="w-4 h-4 text-blue-500" />
                            <span className="text-xs font-semibold text-slate-500">Avg Profit / Transaction</span>
                        </div>
                        <p className="text-xl font-bold text-slate-900">${unitEconomicsData.avgProfitPerTx.toFixed(2)}</p>
                    </div>
                    
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                            <ShoppingBag className="w-4 h-4 text-purple-500" />
                            <span className="text-xs font-semibold text-slate-500">Avg Basket Size</span>
                        </div>
                        <p className="text-xl font-bold text-slate-900">{unitEconomicsData.avgBasketSize} items</p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                            <Tag className="w-4 h-4 text-amber-500" />
                            <span className="text-xs font-semibold text-slate-500">Avg Cost / Item</span>
                        </div>
                        <p className="text-xl font-bold text-slate-900">${unitEconomicsData.avgCostPerItem.toFixed(2)}</p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                            <UserCheck className="w-4 h-4 text-emerald-500" />
                            <span className="text-xs font-semibold text-slate-500">Profit / Labor Hr</span>
                        </div>
                        <p className="text-xl font-bold text-slate-900">${unitEconomicsData.grossProfitPerLaborHr.toFixed(2)}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
