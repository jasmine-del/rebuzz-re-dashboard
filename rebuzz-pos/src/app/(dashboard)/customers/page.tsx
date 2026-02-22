"use client";

import { useState } from "react";
import { DateRangeFilter } from "@/components/shared/date-range-filter";
import {
    Users,
    UserCheck,
    Wallet,
    Heart,
    Send
} from "lucide-react";
import { KPICard } from "@/components/dashboard/kpi-card";
import { RetentionPieChart } from "@/components/dashboard/charts/retention-pie-chart";
import { TopCustomersTable } from "@/components/dashboard/tables/top-customers-table";
import {
    customerStats,
    customerBreakdown,
    topCustomers,
    atRiskCustomers,
    customerSegments
} from "@/lib/data/customers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export default function CustomersPage() {
    const [dateRange, setDateRange] = useState("month");

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Customer Analytics</h1>
                    <p className="text-muted-foreground">Detailed insights into behavioral segments and loyalty</p>
                </div>
                <DateRangeFilter value={dateRange} onChange={setDateRange} />
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard
                    title="Total Customers"
                    value={customerStats.totalCustomers.toLocaleString()}
                    icon={Users}
                    change={`+${customerStats.newThisMonth}`}
                    subtext="new this month"
                    trend="up"
                />
                <KPICard
                    title="Loyalty Members"
                    value={customerStats.activeLoyaltyMembers.toLocaleString()}
                    icon={UserCheck}
                    subtext={`${((customerStats.activeLoyaltyMembers / customerStats.totalCustomers) * 100).toFixed(1)}% adoption`}
                    color="text-emerald-500"
                />
                <KPICard
                    title="Avg. LTV"
                    value={`$${customerStats.avgLifetimeValue.toFixed(2)}`}
                    icon={Wallet}
                    subtext="per customer"
                    color="text-blue-500"
                />
                <KPICard
                    title="Satisfaction"
                    value={`${customerStats.customerSatisfaction} / 5.0`}
                    icon={Heart}
                    subtext="based on reviews"
                    color="text-rose-500"
                    trend="up"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Retention Breakdown */}
                <div className="lg:col-span-1">
                    <RetentionPieChart
                        data={customerBreakdown}
                        title="Retention Mix"
                        description="New vs Repeat customers"
                    />
                </div>

                {/* Behavioral Segments */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Lifecycle Segments</CardTitle>
                        <p className="text-sm text-muted-foreground">Customer distribution by engagement level</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {customerSegments.map((segment) => (
                            <div key={segment.name} className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex flex-col">
                                        <span className="font-medium">{segment.name}</span>
                                        <span className="text-xs text-muted-foreground">{segment.description}</span>
                                    </div>
                                    <span className="text-muted-foreground font-bold">{segment.value}%</span>
                                </div>
                                <Progress value={segment.value} className="h-2" />
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Top Customers Table */}
            <TopCustomersTable data={topCustomers} title="High-Value Customers" />

            {/* At-Risk Engagement */}
            <Card>
                <CardHeader>
                    <CardTitle>Engagement Opportunities</CardTitle>
                    <p className="text-sm text-muted-foreground">At-risk customers who haven&apos;t visited recently</p>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                        {atRiskCustomers.map((customer) => (
                            <Card key={customer.id} className="bg-muted/30 border-dashed">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-bold text-sm">{customer.name}</h4>
                                        <span className="text-[10px] bg-rose-500/10 text-rose-500 px-2 py-0.5 rounded-full">At Risk</span>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                                            <Users className="h-3 w-3" /> Last: {customer.lastVisit}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {customer.reason}
                                        </p>
                                    </div>
                                    <Button size="sm" variant="outline" className="w-full h-8 gap-2">
                                        <Send className="h-3 w-3" />
                                        <span>Send Promo</span>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
