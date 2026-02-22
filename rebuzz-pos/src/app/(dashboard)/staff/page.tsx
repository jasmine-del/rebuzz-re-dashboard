"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DateRangeFilter } from "@/components/shared/date-range-filter";
import { UserCog, AlertTriangle, CheckCircle2, Info, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { staffPerformance, ordersPerHourByStaff, shiftAnalysis, staffRecommendations } from "@/lib/data/staff";

const alertIcons = { warning: AlertTriangle, success: CheckCircle2, info: Info };
const alertColors = {
    warning: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    success: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    info: "text-blue-500 bg-blue-500/10 border-blue-500/20",
};
const coverageColors = {
    Good: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    "Needs +1": "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Adequate: "bg-blue-500/10 text-blue-500 border-blue-500/20",
};

export default function StaffPage() {
    const [dateRange, setDateRange] = useState("week");

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Staff</h1>
                    <p className="text-muted-foreground">Performance metrics and shift analysis</p>
                </div>
                <DateRangeFilter value={dateRange} onChange={setDateRange} />
            </div>

            <Card>
                <CardHeader><CardTitle>Staff Performance</CardTitle><CardDescription>Today&apos;s metrics by team member</CardDescription></CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead><TableHead>Role</TableHead><TableHead>Shift</TableHead>
                                <TableHead className="text-right">Orders Today</TableHead><TableHead className="text-right">Avg/Hour</TableHead><TableHead className="text-right">Rating</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {staffPerformance.map((s) => (
                                <TableRow key={s.id}>
                                    <TableCell className="font-medium">{s.name}</TableCell>
                                    <TableCell><Badge variant="outline">{s.role}</Badge></TableCell>
                                    <TableCell className="text-muted-foreground">{s.shift}</TableCell>
                                    <TableCell className="text-right">{s.ordersToday}</TableCell>
                                    <TableCell className="text-right">{s.avgPerHour}</TableCell>
                                    <TableCell className="text-right flex items-center justify-end gap-1"><Star className="h-3 w-3 text-amber-500 fill-amber-500" />{s.rating}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader><CardTitle>Orders per Hour by Staff</CardTitle><CardDescription>Hourly breakdown of order processing</CardDescription></CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={ordersPerHourByStaff}>
                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                            <XAxis dataKey="hour" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                            <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} />
                            <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                formatter={(value: any) => [value, "Orders"]}
                            />
                            <Legend />
                            <Bar dataKey="anna" name="Anna K." fill="hsl(var(--chart-1))" stackId="a" />
                            <Bar dataKey="carlos" name="Carlos M." fill="hsl(var(--chart-2))" stackId="a" />
                            <Bar dataKey="diana" name="Diana P." fill="hsl(var(--chart-3))" stackId="a" />
                            <Bar dataKey="eric" name="Eric T." fill="hsl(var(--chart-4))" stackId="a" />
                            <Bar dataKey="fiona" name="Fiona L." fill="hsl(var(--chart-5))" stackId="a" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Shift Analysis & Efficiency</CardTitle>
                    <CardDescription>Performance metrics across different time blocks</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Shift Period</TableHead>
                                <TableHead className="text-right">Staff</TableHead>
                                <TableHead className="text-right">Orders</TableHead>
                                <TableHead className="text-right whitespace-nowrap">Avg Orders/Staff</TableHead>
                                <TableHead className="text-right">Revenue</TableHead>
                                <TableHead className="text-right whitespace-nowrap">Labor Cost</TableHead>
                                <TableHead className="text-right">ATV</TableHead>
                                <TableHead className="text-right">Coverage</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {shiftAnalysis.map((s) => (
                                <TableRow key={s.shift}>
                                    <TableCell className="font-medium">{s.shift}</TableCell>
                                    <TableCell className="text-right">{s.staff}</TableCell>
                                    <TableCell className="text-right">{s.totalOrders}</TableCell>
                                    <TableCell className="text-right">{s.avgOrdersPerStaff}</TableCell>
                                    <TableCell className="text-right font-semibold text-emerald-500">${s.revenue.toLocaleString()}</TableCell>
                                    <TableCell className="text-right text-red-400">${s.laborCost}</TableCell>
                                    <TableCell className="text-right font-medium text-blue-400">${s.atv}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant="outline" className={coverageColors[s.coverage]}>{s.coverage}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader><CardTitle>Staffing Recommendations</CardTitle></CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {staffRecommendations.map((a, i) => {
                            const Icon = alertIcons[a.type];
                            return (
                                <div key={i} className={`flex items-start gap-3 rounded-lg border p-3 ${alertColors[a.type]}`}>
                                    <Icon className="h-4 w-4 mt-0.5 shrink-0" /><p className="text-sm">{a.message}</p>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
            {/* Staffing Insights & Recommendations */}
            <Card>
                <CardHeader>
                    <CardTitle>Staffing Intelligence</CardTitle>
                    <CardDescription>AI-driven schedule optimization and sentiment insights</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {staffRecommendations.map((rec) => {
                            const Icon = alertIcons[rec.type];
                            return (
                                <div
                                    key={rec.id}
                                    className={`flex flex-col gap-3 rounded-lg border p-4 transition-all hover:bg-muted/50 ${alertColors[rec.type]}`}
                                >
                                    <div className="flex items-center gap-2">
                                        <Icon className="h-5 w-5" />
                                        <h4 className="font-bold text-sm tracking-tight">{rec.title}</h4>
                                    </div>
                                    <p className="text-sm leading-relaxed opacity-90">{rec.message}</p>
                                    <div className="mt-auto pt-2 flex items-center justify-between">
                                        <Badge variant="outline" className="bg-background/50 border-none text-[10px]">
                                            AI Suggestion
                                        </Badge>
                                        <Button variant="ghost" size="sm" className="h-7 text-xs font-bold px-2 hover:bg-background/20">
                                            Apply Now
                                        </Button>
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
