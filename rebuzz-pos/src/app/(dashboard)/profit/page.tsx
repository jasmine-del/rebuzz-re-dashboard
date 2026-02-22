"use client";

import { useState } from "react";
import { DateRangeFilter } from "@/components/shared/date-range-filter";
import {
    DollarSign,
    TrendingUp,
    TrendingDown,
    Percent
} from "lucide-react";
import { KPICard } from "@/components/dashboard/kpi-card";
import { RefundTable } from "@/components/dashboard/tables/refund-table";
import { RevenueBarChart } from "@/components/dashboard/charts/revenue-bar-chart";
import {
    profitByProduct,
    grossVsNetProfit,
    refundData,
    expenseBreakdown
} from "@/lib/data/profit";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
    PieChart,
    Pie,
    Cell
} from "recharts";

export default function ProfitPage() {
    const [dateRange, setDateRange] = useState("month");

    const totalRevenue = profitByProduct.reduce((acc, curr) => acc + curr.revenue, 0);
    const totalCost = profitByProduct.reduce((acc, curr) => acc + curr.cost, 0);
    const avgMargin = profitByProduct.reduce((acc, curr) => acc + curr.margin, 0) / profitByProduct.length;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Profit & Cost</h1>
                    <p className="text-muted-foreground">Financial performance and margin analysis</p>
                </div>
                <DateRangeFilter value={dateRange} onChange={setDateRange} />
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard
                    title="Total Revenue"
                    value={`$${totalRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    change="+15.2%"
                    trend="up"
                />
                <KPICard
                    title="Operating Expenses"
                    value={`$${totalCost.toLocaleString()}`}
                    icon={TrendingDown}
                    change="+4.5%"
                    trend="down"
                    color="text-rose-500"
                />
                <KPICard
                    title="Net Profit"
                    value={`$${(totalRevenue - totalCost).toLocaleString()}`}
                    icon={TrendingUp}
                    change="+21.3%"
                    trend="up"
                    color="text-emerald-500"
                />
                <KPICard
                    title="Avg. Margin"
                    value={`${avgMargin.toFixed(1)}%`}
                    icon={Percent}
                    trend="neutral"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Profit Trends */}
                <Card>
                    <CardHeader>
                        <CardTitle>Gross vs Net Profit</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={grossVsNetProfit}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                                <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "hsl(var(--card))",
                                        border: "1px solid hsl(var(--border))",
                                        borderRadius: "8px",
                                        color: "hsl(var(--foreground))",
                                    }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="gross" name="Gross Profit" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                                <Line type="monotone" dataKey="net" name="Net Profit" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Expenses Breakdown */}
                <Card>
                    <CardHeader>
                        <CardTitle>Operating Expenses</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col md:flex-row items-center gap-8">
                        <div className="h-[200px] w-full md:w-1/2">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={expenseBreakdown}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="amount"
                                    >
                                        {expenseBreakdown.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="w-full md:w-1/2 space-y-3">
                            {expenseBreakdown.map((item) => (
                                <div key={item.category} className="flex flex-col gap-1">
                                    <div className="flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-2">
                                            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                                            <span>{item.category}</span>
                                        </div>
                                        <span className="font-bold">${item.amount.toLocaleString()}</span>
                                    </div>
                                    <div className="h-1 bg-muted rounded-full overflow-hidden">
                                        <div className="h-full" style={{ width: `${item.percentage}%`, backgroundColor: item.color }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Refund Tracking */}
            <RefundTable data={refundData} title="Recent Refunds & Adjustments" />
        </div>
    );
}
