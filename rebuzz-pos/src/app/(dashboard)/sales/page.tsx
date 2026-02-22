"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { DateRangeFilter } from "@/components/shared/date-range-filter";
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle2, Info, DollarSign, ShoppingBag, Package, TrendingUp as TrendingUpIcon } from "lucide-react";
import { KPICard } from "@/components/dashboard/kpi-card";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Legend,
} from "recharts";
import {
    revenueByProduct,
    weeklySalesTrend,
    monthlySalesTrend,
    topSellingItems,
    slowMovingItems,
    campaignAnalysis,
    salesAlerts,
} from "@/lib/data/sales";
import { dailySalesTrend } from "@/lib/data/dashboard";

const trendIcons = { up: TrendingUp, down: TrendingDown, stable: Minus };
const trendColors = { up: "text-emerald-500", down: "text-red-500", stable: "text-muted-foreground" };
const alertIcons = { warning: AlertTriangle, success: CheckCircle2, info: Info };
const alertColors = {
    warning: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    success: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    info: "text-blue-500 bg-blue-500/10 border-blue-500/20",
};

export default function SalesPage() {
    const [dateRange, setDateRange] = useState("month");

    // Calculated from revenueByProduct
    const totalRevenue = revenueByProduct.reduce((acc, curr) => acc + curr.revenue, 0);
    const totalUnits = topSellingItems.reduce((acc, curr) => acc + curr.units, 0);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Sales & Revenue</h1>
                    <p className="text-muted-foreground">Detailed sales analytics and trends</p>
                </div>
                <DateRangeFilter value={dateRange} onChange={setDateRange} />
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard
                    title="Total Revenue"
                    value={`$${totalRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    change="+12.5%"
                    trend="up"
                />
                <KPICard
                    title="Total Orders"
                    value="1,248"
                    icon={ShoppingBag}
                    change="+5.2%"
                    trend="up"
                />
                <KPICard
                    title="Units Sold"
                    value={totalUnits.toLocaleString()}
                    icon={Package}
                    change="+8.1%"
                    trend="up"
                />
                <KPICard
                    title="Top Category"
                    value="Beverages"
                    icon={TrendingUpIcon}
                    subtext="42% of total sales"
                    color="text-blue-500"
                />
            </div>

            {/* Revenue by Product */}
            <Card>
                <CardHeader>
                    <CardTitle>Revenue by Product</CardTitle>
                    <CardDescription>Top earning products this period</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={revenueByProduct} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                            <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                            <YAxis dataKey="product" type="category" width={140} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                formatter={(value: any) => [`$${value?.toLocaleString()}`, "Revenue"]}
                            />
                            <Bar dataKey="revenue" fill="hsl(var(--chart-1))" radius={[0, 6, 6, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            {/* Sales Trends (Tabbed) */}
            <Card>
                <CardHeader>
                    <CardTitle>Sales Trends</CardTitle>
                    <CardDescription>Track sales over different time periods</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="daily">
                        <TabsList className="mb-4">
                            <TabsTrigger value="daily">Daily</TabsTrigger>
                            <TabsTrigger value="weekly">Weekly</TabsTrigger>
                            <TabsTrigger value="monthly">Monthly</TabsTrigger>
                        </TabsList>
                        <TabsContent value="daily">
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={dailySalesTrend}>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                    <XAxis dataKey="day" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                    <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }}
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        formatter={(value: any) => [`$${value?.toLocaleString()}`, "Sales"]}
                                    />
                                    <Line type="monotone" dataKey="sales" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ r: 4 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </TabsContent>
                        <TabsContent value="weekly">
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={weeklySalesTrend}>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                    <XAxis dataKey="week" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                    <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }}
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        formatter={(value: any) => [`$${value?.toLocaleString()}`, "Sales"]}
                                    />
                                    <Bar dataKey="sales" fill="hsl(var(--chart-3))" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </TabsContent>
                        <TabsContent value="monthly">
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={monthlySalesTrend}>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                    <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                    <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }}
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        formatter={(value: any) => [`$${value?.toLocaleString()}`, "Sales"]}
                                    />
                                    <Line type="monotone" dataKey="sales" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={{ r: 4 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>

            {/* Top Selling & Slow Moving Items */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Top Selling Items</CardTitle>
                        <CardDescription>Best performers this period</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12">#</TableHead>
                                    <TableHead>Product</TableHead>
                                    <TableHead className="text-right">Units</TableHead>
                                    <TableHead className="text-right">Revenue</TableHead>
                                    <TableHead className="text-right">Trend</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {topSellingItems.map((item) => {
                                    const TrendIcon = trendIcons[item.trend];
                                    return (
                                        <TableRow key={item.rank}>
                                            <TableCell className="font-medium">{item.rank}</TableCell>
                                            <TableCell>{item.product}</TableCell>
                                            <TableCell className="text-right">{item.units.toLocaleString()}</TableCell>
                                            <TableCell className="text-right">${item.revenue.toLocaleString()}</TableCell>
                                            <TableCell className="text-right">
                                                <TrendIcon className={`h-4 w-4 inline ${trendColors[item.trend]}`} />
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Slow Moving Items</CardTitle>
                        <CardDescription>Products that need attention</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead className="text-right">Units</TableHead>
                                    <TableHead className="text-right">Revenue</TableHead>
                                    <TableHead className="text-right">Last Sold</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {slowMovingItems.map((item) => (
                                    <TableRow key={item.product}>
                                        <TableCell>{item.product}</TableCell>
                                        <TableCell className="text-right">{item.units}</TableCell>
                                        <TableCell className="text-right">${item.revenue.toLocaleString()}</TableCell>
                                        <TableCell className="text-right text-muted-foreground">{item.lastSold}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* Campaign Analysis */}
            <Card>
                <CardHeader>
                    <CardTitle>Campaign Analysis</CardTitle>
                    <CardDescription>Sales before vs after discounts</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={campaignAnalysis}>
                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                            <XAxis dataKey="campaign" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                            <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} />
                            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                formatter={(value: any) => [`$${value?.toLocaleString()}`, "Revenue"]}
                            />
                            <Legend />
                            <Bar dataKey="before" name="Before Campaign" fill="hsl(var(--chart-4))" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="after" name="After Campaign" fill="hsl(var(--chart-2))" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="mt-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Campaign</TableHead>
                                    <TableHead className="text-right">Uplift %</TableHead>
                                    <TableHead className="text-right">Profit Impact %</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {campaignAnalysis.map((c) => (
                                    <TableRow key={c.campaign}>
                                        <TableCell>{c.campaign}</TableCell>
                                        <TableCell className="text-right text-emerald-500">+{c.uplift}%</TableCell>
                                        <TableCell className={`text-right ${c.profitImpact < 0 ? "text-red-500" : "text-emerald-500"}`}>
                                            {c.profitImpact > 0 ? "+" : ""}{c.profitImpact}%
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            {/* Recommendations & Alerts */}
            <Card>
                <CardHeader>
                    <CardTitle>Recommendations & Alerts</CardTitle>
                    <CardDescription>AI-driven insights for your business</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {salesAlerts.map((alert, i) => {
                            const Icon = alertIcons[alert.type];
                            return (
                                <div key={i} className={`flex items-start gap-3 rounded-lg border p-4 ${alertColors[alert.type]}`}>
                                    <Icon className="h-5 w-5 mt-0.5 shrink-0" />
                                    <div>
                                        <p className="font-medium text-sm">{alert.title}</p>
                                        <p className="text-sm mt-1 opacity-90">{alert.message}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
