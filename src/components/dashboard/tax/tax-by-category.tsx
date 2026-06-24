"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { taxByCategoryData } from "./data"

export function TaxByCategory() {
    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-3 rounded-xl shadow-lg border border-slate-100 text-sm">
                    <p className="font-bold text-slate-800 mb-2">{label}</p>
                    <p className="text-slate-600">Taxable Base: <span className="font-semibold">Rs {data.base.toLocaleString()}</span></p>
                    <p className="text-slate-600">Applied Rate: <span className="font-semibold text-blue-600">{data.rate}%</span></p>
                    <p className="text-slate-600">Tax Collected: <span className="font-semibold text-emerald-600">Rs {data.tax.toLocaleString()}</span></p>
                </div>
            );
        }
        return null;
    };

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Tax by Category</CardTitle>
                <CardDescription>Tax collected broken down by product category</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={taxByCategoryData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                            <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `Rs ${(v/1000).toFixed(0)}k`} />
                            <YAxis type="category" dataKey="category" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc" }} />
                            <Bar dataKey="tax" radius={[0, 4, 4, 0]} barSize={24}>
                                {taxByCategoryData.map((entry, index) => (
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
