"use client";

import { useState } from "react";
import { DateRangeFilter } from "@/components/shared/date-range-filter";
import {
    Package,
    AlertTriangle,
    ArrowDown,
    ArrowUp,
    Zap,
    History,
    RefreshCcw,
    Truck
} from "lucide-react";
import { KPICard } from "@/components/dashboard/kpi-card";
import { InventoryStatusTable } from "@/components/dashboard/tables/inventory-status-table";
import {
    stockLevels,
    movementData,
    restockSuggestions
} from "@/lib/data/inventory";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function InventoryPage() {
    const [dateRange, setDateRange] = useState("week");

    const lowStockCount = stockLevels.filter(s => s.status === 'low').length;
    const overstockCount = stockLevels.filter(s => s.status === 'overstock').length;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
                    <p className="text-muted-foreground">Monitor stock levels and supply chain health</p>
                </div>
                <DateRangeFilter value={dateRange} onChange={setDateRange} />
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard
                    title="Total SKU"
                    value={stockLevels.length}
                    icon={Package}
                    subtext="active inventory items"
                />
                <KPICard
                    title="Low Stock"
                    value={lowStockCount}
                    icon={AlertTriangle}
                    trend={lowStockCount > 0 ? "down" : "neutral"}
                    color="text-rose-500"
                    subtext="items below threshold"
                />
                <KPICard
                    title="Overstock"
                    value={overstockCount}
                    icon={ArrowUp}
                    color="text-blue-500"
                    subtext="excess capital tied up"
                />
                <KPICard
                    title="Movement Index"
                    value="84"
                    icon={Zap}
                    trend="up"
                    color="text-amber-500"
                    subtext="stock turnover rate"
                />
            </div>

            {/* Main Inventory Table */}
            <InventoryStatusTable data={stockLevels} title="Stock Levels & Projections" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Movement Speed */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Fast Moving Items</CardTitle>
                        <p className="text-sm text-muted-foreground">Highest turnover items this {dateRange}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {movementData.filter(m => m.category === 'Fast').slice(0, 5).map((item) => (
                            <div key={item.product} className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <p className="text-sm font-medium">{item.product}</p>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="text-[10px] text-emerald-500 bg-emerald-500/5">Fast</Badge>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold">{item.speed}%</p>
                                    <p className="text-[10px] text-muted-foreground">Velocity</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Restock Intelligence */}
                <Card className="lg:col-span-2">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Restock Intelligence</CardTitle>
                            <p className="text-sm text-muted-foreground">Predictive replenishment suggestions</p>
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                            <Truck className="h-4 w-4" />
                            <span>Bulk Reorder</span>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {restockSuggestions.map((suggestion) => (
                                <div key={suggestion.product} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
                                    <div className="flex gap-4 items-center">
                                        <RefreshCcw className={`h-5 w-5 ${suggestion.priority === 'critical' ? 'text-rose-500' : 'text-primary'}`} />
                                        <div className="space-y-0.5">
                                            <p className="text-sm font-bold">{suggestion.product}</p>
                                            <p className="text-xs text-muted-foreground">
                                                Out in <span className="text-foreground font-medium">{suggestion.daysUntilOut} days</span> (Using {suggestion.dailyUsage}/day)
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="text-right mr-2">
                                            <p className="text-xs text-muted-foreground">Suggested Order</p>
                                            <p className="text-sm font-bold">{suggestion.suggestedOrder} units</p>
                                        </div>
                                        <Button size="sm" variant={suggestion.priority === 'critical' ? 'default' : 'secondary'}>Order</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
