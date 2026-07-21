"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts"
import { budgetGaugesData } from "./data"

export function ExpenseBudgetGauges() {
    return (
        <Card className="shadow-sm col-span-full">
            <CardHeader>
                <CardTitle>Expense Budget Gauges</CardTitle>
                <CardDescription>Current spending vs allocated budget per category</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                    {budgetGaugesData.map((gauge) => {
                        const pct = (gauge.used / gauge.budget) * 100;
                        const isOver = pct > 100;
                        
                        // Recalculate color based on percentage for dynamic RAG
                        let fill = "#10b981"; // green <90%
                        if (pct >= 90 && pct <= 100) fill = "#f59e0b"; // amber 90-100%
                        if (pct > 100) fill = "#ef4444"; // red >100%

                        const data = [
                            { name: "bg", value: 100, fill: "#f1f5f9" },
                            { name: "used", value: Math.min(pct, 100), fill: fill }
                        ];

                        return (
                            <div key={gauge.category} className="flex flex-col items-center">
                                <h4 className="text-sm font-semibold text-slate-700 mb-2">{gauge.category}</h4>
                                <div className="h-28 w-28 relative">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RadialBarChart 
                                            cx="50%" cy="50%" 
                                            innerRadius="70%" outerRadius="100%" 
                                            barSize={10} data={data} 
                                            startAngle={90} endAngle={-270}
                                        >
                                            <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#f8fafc' }} />
                                        </RadialBarChart>
                                    </ResponsiveContainer>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                        <span className={`text-xl font-bold ${isOver ? 'text-red-600' : 'text-slate-800'}`}>
                                            {Math.round(pct)}%
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-3 text-center">
                                    <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Actual / Budget</p>
                                    <p className="text-xs font-medium text-slate-600">
                                        ${(gauge.used/1000).toFixed(1)}k <span className="text-slate-300">/</span> ${(gauge.budget/1000).toFixed(1)}k
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    )
}
