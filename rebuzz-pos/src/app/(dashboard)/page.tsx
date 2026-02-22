"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DateRangeFilter } from "@/components/shared/date-range-filter";
import {
    DollarSign,
    ShoppingCart,
    Package,
    TrendingUp,
    Users,
    Activity,
    AlertTriangle,
    CheckCircle2,
    Info,
    ArrowUpRight,
    ArrowDownRight,
    Minus
} from "lucide-react";
import { KPICard } from "@/components/dashboard/kpi-card";
import { RevenueBarChart } from "@/components/dashboard/charts/revenue-bar-chart";
import { ForecastLineChart } from "@/components/dashboard/charts/forecast-line-chart";
import { PeakHoursChart } from "@/components/dashboard/charts/peak-hours-chart";
import { RetentionPieChart } from "@/components/dashboard/charts/retention-pie-chart";
import {
    kpiData,
    dailySalesTrend,
    salesByLocation,
    forecastedSalesTrend,
    peakHoursPerDay,
    alerts,
} from "@/lib/data/dashboard";
import { profitByProduct } from "@/lib/data/profit";
import { customerBreakdown } from "@/lib/data/customers";

const alertIcons = {
    warning: AlertTriangle,
    success: CheckCircle2,
    info: Info,
};

const alertColors = {
    warning: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    success: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    info: "text-blue-500 bg-blue-500/10 border-blue-500/20",
};

export default function DashboardPage() {
    const [dateRange, setDateRange] = useState("week");

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                    <p className="text-muted-foreground">Comprehensive business performance and forecasts</p>
                </div>
                <DateRangeFilter value={dateRange} onChange={setDateRange} />
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard
                    title="Total Sales"
                    value={`$${kpiData.totalSales.toLocaleString()}`}
                    icon={DollarSign}
                    change="+12.5%"
                    subtext="vs last period"
                    trend="up"
                    color="text-emerald-500"
                />
                <KPICard
                    title="Total Orders"
                    value={kpiData.totalOrders.toLocaleString()}
                    icon={ShoppingCart}
                    change="+8.2%"
                    subtext="vs last period"
                    trend="up"
                    color="text-blue-500"
                />
                <KPICard
                    title="Customer LTV"
                    value={`$${kpiData.clv.toFixed(2)}`}
                    icon={Users}
                    change="+5.4%"
                    subtext="lifetime average"
                    trend="up"
                    color="text-violet-500"
                />
                <KPICard
                    title="Churn Risk"
                    value={`${kpiData.churnRisk}%`}
                    icon={Activity}
                    change="-2.1%"
                    subtext="of total customers"
                    trend="down"
                    color="text-rose-500"
                />
                <KPICard
                    title="Forecasted Sales"
                    value={`$${kpiData.forecastedSales.toLocaleString()}`}
                    icon={TrendingUp}
                    subtext="next 30 days"
                    trend="neutral"
                    color="text-amber-500"
                />
                <KPICard
                    title="Discount Impact"
                    value={`-$${Math.abs(kpiData.discountImpact).toLocaleString()}`}
                    icon={ArrowDownRight}
                    subtext="revenue lost to offers"
                    trend="down"
                    color="text-rose-400"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Forecast Sales Chart */}
                <ForecastLineChart
                    data={forecastedSalesTrend}
                    title="Sales Forecast"
                    description="Actual vs Predicted sales performance"
                />

                {/* Retention Pie Chart */}
                <RetentionPieChart
                    data={customerBreakdown}
                    title="Customer Retention"
                    description="New vs Returning customer ratio"
                />

                {/* Revenue by Product Bar Chart */}
                <RevenueBarChart
                    data={profitByProduct}
                    title="Revenue by Product"
                    description="Top performing menu items"
                />

                {/* Peak Hours Stacked Bar Chart */}
                <PeakHoursChart
                    data={peakHoursPerDay}
                    title="Peak Hours Traffic"
                    description="Daily traffic distribution by time of day"
                />
            </div>

            {/* Alerts & Insights */}
            <Card>
                <CardHeader>
                    <CardTitle>Business Alerts & Insights</CardTitle>
                    <CardDescription>Critical updates requiring attention</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {alerts.map((alert, i) => {
                            const Icon = alertIcons[alert.type];
                            return (
                                <div
                                    key={i}
                                    className={`flex items-start gap-3 rounded-lg border p-4 transition-all hover:translate-x-1 ${alertColors[alert.type]}`}
                                >
                                    <Icon className="h-5 w-5 shrink-0" />
                                    <p className="text-sm font-medium leading-tight">{alert.message}</p>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
