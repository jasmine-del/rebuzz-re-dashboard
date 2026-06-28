"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from "recharts"
import { varianceData } from "./data"

export function ProfitVarianceBridge() {
    let runningTotal = 0;
    const chartData = varianceData.map((step) => {
        if (step.isTotal) {
            runningTotal = step.value;
            return {
                name: step.name,
                base: 0,
                value: step.value,
                isTotal: true,
                rawVal: step.value,
                fill: "#94a3b8" // Slate for totals
            };
        } else {
            const start = runningTotal;
            runningTotal += step.value;
            // If value is positive, base is start, and it goes up.
            // If value is negative, base is start + value (the lower point), and it goes up by abs(value).
            return {
                name: step.name,
                base: step.value > 0 ? start : start + step.value,
                value: Math.abs(step.value),
                isTotal: false,
                rawVal: step.value,
                fill: step.value > 0 ? "#10b981" : "#f43f5e" // Emerald for positive, Rose for negative
            };
        }
    });

    const formatCurrency = (val: number) => `$${(val / 1000).toFixed(1)}k`;
    // We only want to show the Y axis zoomed in around the variance range, so calculate min domain
    const minVal = Math.min(...chartData.map(d => d.isTotal ? d.value : d.base)) - 2000;

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Profit Variance Bridge</CardTitle>
                <CardDescription>Why did net profit change vs last month?</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis domain={[Math.floor(minVal/1000)*1000, 'auto']} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={formatCurrency} />
                            <Tooltip
                                cursor={{ fill: "transparent" }}
                                contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                formatter={(v: any, name: any, props: any) => {
                                    if (name === "base") return [];
                                    const raw = props.payload.rawVal;
                                    const sign = raw > 0 && !props.payload.isTotal ? "+" : "";
                                    return [`${sign}$${raw.toLocaleString()}`, props.payload.isTotal ? "Total" : "Variance"];
                                }}
                                labelFormatter={(label) => <span className="font-semibold text-slate-700">{label}</span>}
                            />
                            <Bar dataKey="base" stackId="a" fill="transparent" />
                            <Bar dataKey="value" stackId="a" radius={[2, 2, 2, 2]}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
