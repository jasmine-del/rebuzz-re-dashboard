"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { collectedRemittedTrend } from "./data"

export function TaxCollectedRemitted() {
    return (
        <Card className="shadow-sm col-span-full lg:col-span-2">
            <CardHeader>
                <CardTitle>Tax Collected vs Remitted</CardTitle>
                <CardDescription>Monthly tracking of VAT collection vs payments to government</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={collectedRemittedTrend} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                            
                            <Tooltip
                                contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                formatter={(value: any, name: any) => [`$${value.toLocaleString()}`, name]}
                            />
                            <Legend />

                            <Bar dataKey="collected" name="Tax Collected" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                            <Line type="monotone" dataKey="remitted" name="Remitted / Paid" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                            <Line type="step" dataKey="outstanding" name="Outstanding Balance" stroke="#f43f5e" strokeDasharray="5 5" strokeWidth={2} dot={false} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
