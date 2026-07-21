"use client"

import { useState, useMemo } from "react"
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip as RechartsTooltip, ResponsiveContainer, ReferenceDot, ReferenceLine
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { AlertTriangle, TrendingUp, TrendingDown, DollarSign, Package, Percent, Activity } from "lucide-react"
import { HistoricalSale, estimateElasticity } from "@/lib/price-elasticity"

interface WhatIfPriceSliderProps {
    productName: string
    currentPrice: number
    unitCost: number
    historicalSales: HistoricalSale[]
    providedElasticity?: number
}

function fmtCurrency(n: number) {
    return `$${n.toFixed(2)}`
}

function fmtNum(n: number) {
    return Math.round(n).toLocaleString()
}

function DeltaBadge({ pct }: { pct: number }) {
    if (Math.abs(pct) < 0.1) {
        return <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-md">No change</span>
    }
    const isUp = pct > 0
    return (
        <span className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
            isUp ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
        }`}>
            {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {Math.abs(pct).toFixed(1)}%
        </span>
    )
}

export function WhatIfPriceSlider({
    productName,
    currentPrice,
    unitCost,
    historicalSales,
    providedElasticity
}: WhatIfPriceSliderProps) {
    // Limit price slider range securely above unit cost
    const minPrice = Math.max(unitCost + 0.1, currentPrice * 0.5)
    const maxPrice = currentPrice * 1.5

    const [sliderPrice, setSliderPrice] = useState([currentPrice])
    const activePrice = sliderPrice[0]

    const model = useMemo(() => estimateElasticity(historicalSales), [historicalSales])

    const isReliable = providedElasticity !== undefined ? true : model.isReliable

    const baselineUnits = useMemo(() => {
        if (!isReliable) return 0
        if (providedElasticity !== undefined) {
            const q = historicalSales.reduce((s, x) => s + x.unitsSold, 0) / (historicalSales.length || 1)
            return q || 100 // fallback if no historical data
        }
        return model.slope * currentPrice + model.intercept
    }, [isReliable, providedElasticity, model, currentPrice, historicalSales])

    const slope = useMemo(() => {
        if (providedElasticity !== undefined) {
            return providedElasticity * baselineUnits / currentPrice
        }
        return model.slope
    }, [providedElasticity, baselineUnits, currentPrice, model])

    const intercept = baselineUnits - slope * currentPrice

    // Projected calculations
    const projectedUnits = Math.max(0, slope * activePrice + intercept)
    const projectedRevenue = projectedUnits * activePrice
    const projectedMargin = projectedUnits * (activePrice - unitCost)

    const baseRevenue = baselineUnits * currentPrice
    const baseMargin = baselineUnits * (currentPrice - unitCost)

    const unitsDelta = baselineUnits > 0 ? ((projectedUnits - baselineUnits) / baselineUnits) * 100 : 0
    const revDelta = baseRevenue > 0 ? ((projectedRevenue - baseRevenue) / baseRevenue) * 100 : 0
    const marginDelta = baseMargin > 0 ? ((projectedMargin - baseMargin) / baseMargin) * 100 : 0

    const chartData = useMemo(() => {
        if (!isReliable) return []
        const data = []
        const steps = 30
        const stepSize = (maxPrice - minPrice) / steps
        for (let p = minPrice; p <= maxPrice; p += stepSize) {
            const u = Math.max(0, slope * p + intercept)
            data.push({
                price: p,
                priceFmt: `$${p.toFixed(2)}`,
                revenue: u * p,
                margin: u * (p - unitCost)
            })
        }
        return data
    }, [isReliable, minPrice, maxPrice, slope, intercept, unitCost])

    if (!isReliable) {
        return (
            <Card className="border-dashed border-2 border-slate-200 shadow-sm bg-slate-50/50">
                <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-slate-700">
                        <Activity className="h-4 w-4 text-slate-400" />
                        What-If Price Simulator
                        <Badge variant="outline" className="text-slate-500 border-slate-200 bg-white ml-auto">Not enough data</Badge>
                    </CardTitle>
                </CardHeader>
                <CardContent className="py-6 flex flex-col items-center justify-center text-center">
                    <AlertTriangle className="h-8 w-8 text-amber-500/60 mb-3" />
                    <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
                        There isn't enough historical price variation for <span className="font-semibold text-slate-900">{productName}</span> to predict demand elasticity reliably.
                    </p>
                    <p className="text-xs text-slate-400 mt-2">Need at least 30 transactions with varying prices.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="shadow-sm border-blue-200 overflow-hidden bg-gradient-to-br from-white to-blue-50/30">
            <div className="p-6 sm:p-8 flex flex-col items-center border-b border-slate-100">
                <div className="text-center mb-6">
                    <Badge className="bg-blue-100 text-blue-700 border border-blue-200 hover:bg-blue-100 text-xs font-bold tracking-widest uppercase mb-4">
                        Projected Scenario
                    </Badge>
                    <h3 className="text-2xl sm:text-3xl font-light text-slate-600">
                        What if the price of <span className="font-bold text-slate-900">{productName}</span> was
                    </h3>
                    <div className="mt-4 text-5xl sm:text-6xl font-black text-blue-600 tracking-tighter">
                        {fmtCurrency(activePrice)}
                    </div>
                </div>
                
                {/* ── Slider ── */}
                <div className="w-full max-w-xl mx-auto mt-4 mb-2">
                    <Slider
                        value={sliderPrice}
                        onValueChange={setSliderPrice}
                        min={minPrice}
                        max={maxPrice}
                        step={0.1}
                        className="py-4"
                    />
                    <div className="flex justify-between text-xs font-semibold text-slate-400 mt-2">
                        <span>{fmtCurrency(minPrice)}</span>
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-3 bg-slate-300 mb-1" />
                            <span>Current: {fmtCurrency(currentPrice)}</span>
                        </div>
                        <span>{fmtCurrency(maxPrice)}</span>
                    </div>
                </div>
            </div>

            <CardContent className="p-0">
                <div className="bg-slate-900 text-white p-6 sm:p-8">
                    <h4 className="text-lg font-medium text-slate-400 mb-6 text-center">Then, based on your historical elasticity...</h4>
                    <div className="grid sm:grid-cols-3 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-700/50">
                        {/* Units */}
                        <div className="flex flex-col items-center justify-center sm:pt-0 pt-4">
                            <div className="flex items-center gap-2 text-slate-400 mb-2">
                                <Package className="h-4 w-4" />
                                <span className="text-xs font-semibold uppercase tracking-wider">Est. Units Sold</span>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-3xl font-bold">{fmtNum(projectedUnits)}</span>
                                <DeltaBadge pct={unitsDelta} />
                            </div>
                        </div>
                        {/* Revenue */}
                        <div className="flex flex-col items-center justify-center sm:pt-0 pt-6">
                            <div className="flex items-center gap-2 text-slate-400 mb-2">
                                <DollarSign className="h-4 w-4" />
                                <span className="text-xs font-semibold uppercase tracking-wider">Est. Revenue</span>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-3xl font-bold text-blue-400">{fmtCurrency(projectedRevenue)}</span>
                                <DeltaBadge pct={revDelta} />
                            </div>
                        </div>
                        {/* Margin */}
                        <div className="flex flex-col items-center justify-center sm:pt-0 pt-6">
                            <div className="flex items-center gap-2 text-slate-400 mb-2">
                                <Percent className="h-4 w-4" />
                                <span className="text-xs font-semibold uppercase tracking-wider">Est. Margin</span>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-3xl font-bold text-emerald-400">{fmtCurrency(projectedMargin)}</span>
                                <DeltaBadge pct={marginDelta} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Curve Chart ── */}
                <div className="p-6 bg-white relative">
                    <p className="text-xs font-semibold text-slate-500 mb-4 tracking-wide text-center">PROJECTED REVENUE & MARGIN CURVES</p>
                    <div className="h-[220px] max-w-3xl mx-auto">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                <XAxis 
                                    dataKey="price" 
                                    type="number" 
                                    domain={[minPrice, maxPrice]} 
                                    tickFormatter={(v) => `$${v}`}
                                    stroke="#94a3b8" 
                                    fontSize={10} 
                                    tickLine={false} 
                                    axisLine={false}
                                />
                                <YAxis 
                                    yAxisId="left"
                                    stroke="#94a3b8" 
                                    fontSize={10} 
                                    tickLine={false} 
                                    axisLine={false}
                                    tickFormatter={(v) => `$${v}`}
                                    width={50}
                                />
                                <RechartsTooltip 
                                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px -2px rgb(0 0 0 / 0.12)", fontSize: "12px" }}
                                    formatter={(value: any, name: any) => [`$${Number(value).toFixed(2)}`, name === 'revenue' ? 'Est. Revenue' : 'Est. Margin']}
                                    labelFormatter={(label) => `Price: $${Number(label).toFixed(2)}`}
                                />
                                <ReferenceLine x={currentPrice} stroke="#94a3b8" strokeDasharray="3 3" yAxisId="left" />
                                
                                <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
                                <Line yAxisId="left" type="monotone" dataKey="margin" stroke="#10b981" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
                                
                                {/* Mark the current slider position */}
                                <ReferenceDot x={activePrice} y={projectedRevenue} yAxisId="left" r={6} fill="#2563eb" stroke="white" strokeWidth={2} />
                                <ReferenceDot x={activePrice} y={projectedMargin} yAxisId="left" r={6} fill="#059669" stroke="white" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
