"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from "recharts"
import { menuItemsData } from "./data"

const categoryColors: Record<string, string> = {
    Coffee: "#3b82f6",
    Food: "#f59e0b",
    Bakery: "#8b5cf6",
    Tea: "#10b981"
}

export function MenuEngineeringMatrix() {
    const avgUnits = menuItemsData.reduce((acc, curr) => acc + curr.unitsSold, 0) / menuItemsData.length;
    const avgMargin = menuItemsData.reduce((acc, curr) => acc + curr.margin, 0) / menuItemsData.length;

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-3 rounded-xl shadow-lg border border-slate-100 text-sm">
                    <p className="font-bold text-slate-800 mb-1">{data.name} <span className="text-xs font-normal text-slate-500">({data.category})</span></p>
                    <p className="text-slate-600">Units Sold: <span className="font-semibold">{data.unitsSold}</span></p>
                    <p className="text-slate-600">Margin: <span className="font-semibold">${data.margin.toFixed(2)}</span></p>
                    <p className="text-slate-600">Total Profit: <span className="font-semibold text-emerald-600">${data.profit.toLocaleString()}</span></p>
                </div>
            );
        }
        return null;
    };

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Menu Engineering Matrix</CardTitle>
                <CardDescription>Popularity (Units Sold) vs Profitability (Contribution Margin)</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[400px] relative">
                    {/* Quadrant Labels */}
                    <div className="absolute top-4 right-4 text-emerald-600 font-bold opacity-30 text-xl pointer-events-none">Stars</div>
                    <div className="absolute top-4 left-10 text-blue-600 font-bold opacity-30 text-xl pointer-events-none">Puzzles</div>
                    <div className="absolute bottom-10 right-4 text-amber-600 font-bold opacity-30 text-xl pointer-events-none">Plowhorses</div>
                    <div className="absolute bottom-10 left-10 text-red-600 font-bold opacity-30 text-xl pointer-events-none">Dogs</div>
                    
                    <ResponsiveContainer width="100%" height="100%">
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis type="number" dataKey="unitsSold" name="Units Sold" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                            <YAxis type="number" dataKey="margin" name="Margin" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                            <ReferenceLine x={avgUnits} stroke="#cbd5e1" strokeDasharray="3 3" />
                            <ReferenceLine y={avgMargin} stroke="#cbd5e1" strokeDasharray="3 3" />
                            <Scatter name="Menu Items" data={menuItemsData}>
                                {menuItemsData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={categoryColors[entry.category] || "#94a3b8"} />
                                ))}
                            </Scatter>
                        </ScatterChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 flex flex-wrap gap-4 justify-center">
                    {Object.entries(categoryColors).map(([cat, color]) => (
                        <div key={cat} className="flex items-center gap-1.5 text-xs text-slate-600">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                            {cat}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
