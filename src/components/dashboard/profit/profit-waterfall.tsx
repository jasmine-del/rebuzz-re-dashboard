"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { waterfallData } from "./data"

export function ProfitWaterfall() {
    // Process data to calculate transparent base and visible delta
    let runningTotal = 0;
    const chartData = waterfallData.map((step) => {
        if (step.isTotal) {
            runningTotal = step.value;
            return {
                name: step.name,
                base: 0,
                value: step.value,
                isTotal: true,
                rawVal: step.value,
                fill: step.name === "Net Profit" ? "#10b981" : "#64748b" // Emerald for Net, Slate for Gross
            };
        } else {
            const start = runningTotal;
            runningTotal += step.value; // step.value is negative
            return {
                name: step.name,
                base: runningTotal, // The transparent base
                value: Math.abs(step.value), // The visible block
                isTotal: false,
                rawVal: step.value,
                fill: "#f43f5e" // Rose for decreases
            };
        }
    });

    const formatCurrency = (val: number) => `$${(val / 1000).toFixed(1)}k`;

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Profit Waterfall Bridge</CardTitle>
                <CardDescription>Step-by-step breakdown from Gross Revenue to Net Profit</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={formatCurrency} />
                            <Tooltip
                                cursor={{ fill: "transparent" }}
                                contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                formatter={(v: any, name: any, props: any) => {
                                    if (name === "base") return [];
                                    const raw = props.payload.rawVal;
                                    return [`$${Math.abs(raw).toLocaleString()}`, raw < 0 ? "Decrease" : "Total"];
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
