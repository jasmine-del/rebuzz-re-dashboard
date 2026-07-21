"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area } from "recharts"
import { marginTrendData } from "./data"

export function MarginProfitTrend() {
    return (
        <Card className="shadow-sm col-span-full">
            <CardHeader>
                <CardTitle>Margin & Profit Trend with Forecast</CardTitle>
                <CardDescription>Historical net profit and margin % with 3-month projection</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={marginTrendData} margin={{ top: 20, right: 20, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            
                            {/* Left Y-axis for Profit */}
                            <YAxis yAxisId="left" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                            
                            {/* Right Y-axis for Margin % */}
                            <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} domain={['dataMin - 5', 'dataMax + 5']} />
                            
                            <Tooltip
                                contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                formatter={(value: any, name: any) => {
                                    if (value === undefined) return ["", name];
                                    if (name === "Net Profit" || name === "Projected Profit") return [`$${value.toLocaleString()}`, name];
                                    if (name === "Margin %" || name === "Target Margin") return [`${value}%`, name];
                                    return [value, name];
                                }}
                            />
                            <Legend />

                            {/* Profit Bars */}
                            <Bar yAxisId="left" dataKey={(d) => d.isForecast ? null : d.profit} name="Net Profit" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                            <Bar yAxisId="left" dataKey={(d) => d.isForecast ? d.profit : null} name="Projected Profit" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={40} />

                            {/* Confidence Band for Forecast Margin */}
                            <Area yAxisId="right" type="monotone" dataKey="forecastMarginMax" stroke="none" fill="#10b981" fillOpacity={0.1} />
                            <Area yAxisId="right" type="monotone" dataKey="forecastMarginMin" stroke="none" fill="#ffffff" fillOpacity={1} />

                            {/* Margin Lines */}
                            <Line yAxisId="right" type="monotone" dataKey="margin" name="Margin %" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} connectNulls />
                            <Line yAxisId="right" type="step" dataKey="marginTarget" name="Target Margin" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
