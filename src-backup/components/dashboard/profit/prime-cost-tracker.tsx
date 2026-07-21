"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from "recharts"
import { primeCostData } from "./data"

export function PrimeCostTracker() {
    const currentPrimeCost = primeCostData[primeCostData.length - 1].primeCostPct;
    // RAG logic: <55 green, 55-65 amber (target), >65 red. Actually, in F&B, 55-65 is the target healthy band. Let's color target green, above red, below blue.
    const isHealthy = currentPrimeCost >= 55 && currentPrimeCost <= 65;
    const isDanger = currentPrimeCost > 65;
    const colorClass = isHealthy ? "text-emerald-600" : (isDanger ? "text-red-600" : "text-blue-600");

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Prime Cost Tracker</CardTitle>
                <CardDescription>COGS + Labor as a % of Revenue</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-end justify-between mb-6">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">Current Prime Cost</p>
                        <div className="flex items-baseline gap-2">
                            <h4 className={`text-4xl font-bold ${colorClass}`}>{currentPrimeCost}%</h4>
                            <span className="text-sm text-slate-400">Target: 55-65%</span>
                        </div>
                    </div>
                </div>

                <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={primeCostData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis domain={[50, 75]} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                            
                            {/* Target Band 55-65% */}
                            <ReferenceArea y1={55} y2={65} fill="#10b981" fillOpacity={0.1} />
                            
                            <Tooltip
                                contentStyle={{ borderRadius: "10px", border: "none", boxShadow: "0 4px 16px -2px rgb(0 0 0 / 0.12)" }}
                                formatter={(value: any) => [`${value}%`, "Prime Cost"]}
                            />
                            <Line type="monotone" dataKey="primeCostPct" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: "#3b82f6" }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
