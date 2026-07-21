"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { profitBaseStats } from "./data"

export function WhatIfScenario() {
    // Sliders state: percentage change from baseline. 0 means no change.
    const [priceChange, setPriceChange] = useState([0])
    const [cogsChange, setCogsChange] = useState([0])
    const [laborChange, setLaborChange] = useState([0])
    const [volumeChange, setVolumeChange] = useState([0])

    const baseRevenue = profitBaseStats.grossRevenue;
    // Derive base costs
    const baseMarginRatio = profitBaseStats.avgMargin / 100; // 0.60
    const baseTotalCosts = baseRevenue - profitBaseStats.netProfit; // 110k - 68480 = 41520
    // Let's assume COGS is ~20% of revenue, Labor is ~10% of revenue for scenario purposes (matching waterfall somewhat)
    const baseCogs = 22000;
    const baseLabor = 11000;
    const baseOtherCosts = baseTotalCosts - baseCogs - baseLabor; // 41520 - 33000 = 8520

    // Compute new values
    const volMult = 1 + (volumeChange[0] / 100);
    const priceMult = 1 + (priceChange[0] / 100);
    const cogsMult = 1 + (cogsChange[0] / 100);
    const laborMult = 1 + (laborChange[0] / 100);

    const newRevenue = baseRevenue * volMult * priceMult;
    
    // Costs:
    // COGS changes with volume and COGS rate
    const newCogs = baseCogs * volMult * cogsMult;
    
    // Labor changes slightly with volume (say 50% variable) and labor rate
    const newLabor = (baseLabor * 0.5 + baseLabor * 0.5 * volMult) * laborMult;
    
    // Other costs stay fixed for simplicity
    const newOtherCosts = baseOtherCosts;

    const newTotalCosts = newCogs + newLabor + newOtherCosts;
    const newNetProfit = newRevenue - newTotalCosts;
    const newMarginPct = (newNetProfit / newRevenue) * 100;

    const profitDelta = newNetProfit - profitBaseStats.netProfit;
    const marginDelta = newMarginPct - profitBaseStats.avgMargin;

    return (
        <Card className="shadow-sm col-span-full lg:col-span-1">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 rounded-t-xl">
                <CardTitle className="text-blue-900">What-If Scenario Planner</CardTitle>
                <CardDescription className="text-blue-700/70">Adjust sliders to forecast profit impact</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Sliders */}
                    <div className="space-y-6">
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium text-slate-700">Price Adjust</label>
                                <span className={`text-sm font-bold ${priceChange[0] > 0 ? 'text-emerald-600' : priceChange[0] < 0 ? 'text-red-600' : 'text-slate-500'}`}>
                                    {priceChange[0] > 0 ? '+' : ''}{priceChange[0]}%
                                </span>
                            </div>
                            <Slider value={priceChange} onValueChange={setPriceChange} min={-20} max={20} step={1} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium text-slate-700">Volume (Orders)</label>
                                <span className={`text-sm font-bold ${volumeChange[0] > 0 ? 'text-emerald-600' : volumeChange[0] < 0 ? 'text-red-600' : 'text-slate-500'}`}>
                                    {volumeChange[0] > 0 ? '+' : ''}{volumeChange[0]}%
                                </span>
                            </div>
                            <Slider value={volumeChange} onValueChange={setVolumeChange} min={-30} max={30} step={1} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium text-slate-700">COGS Impact</label>
                                <span className={`text-sm font-bold ${cogsChange[0] < 0 ? 'text-emerald-600' : cogsChange[0] > 0 ? 'text-red-600' : 'text-slate-500'}`}>
                                    {cogsChange[0] > 0 ? '+' : ''}{cogsChange[0]}%
                                </span>
                            </div>
                            <Slider value={cogsChange} onValueChange={setCogsChange} min={-20} max={30} step={1} />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <label className="text-sm font-medium text-slate-700">Labor Costs</label>
                                <span className={`text-sm font-bold ${laborChange[0] < 0 ? 'text-emerald-600' : laborChange[0] > 0 ? 'text-red-600' : 'text-slate-500'}`}>
                                    {laborChange[0] > 0 ? '+' : ''}{laborChange[0]}%
                                </span>
                            </div>
                            <Slider value={laborChange} onValueChange={setLaborChange} min={-20} max={30} step={1} />
                        </div>

                        <div className="pt-2">
                            <button 
                                onClick={() => { setPriceChange([0]); setVolumeChange([0]); setCogsChange([0]); setLaborChange([0]); }}
                                className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                            >
                                Reset All Sliders
                            </button>
                        </div>
                    </div>

                    {/* Results Panel */}
                    <div className="bg-slate-900 rounded-2xl p-6 text-white flex flex-col justify-center space-y-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
                        
                        <div className="relative z-10">
                            <p className="text-slate-400 text-sm font-medium mb-1">Projected Net Profit</p>
                            <div className="flex items-baseline gap-3">
                                <h3 className="text-4xl font-extrabold">${Math.round(newNetProfit).toLocaleString()}</h3>
                                {profitDelta !== 0 && (
                                    <span className={`text-sm font-bold px-2 py-0.5 rounded-full ${profitDelta > 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {profitDelta > 0 ? '+' : ''}${Math.round(profitDelta).toLocaleString()}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="relative z-10">
                            <p className="text-slate-400 text-sm font-medium mb-1">Projected Margin</p>
                            <div className="flex items-baseline gap-3">
                                <h3 className="text-3xl font-bold">{newMarginPct.toFixed(1)}%</h3>
                                {marginDelta !== 0 && (
                                    <span className={`text-sm font-bold ${marginDelta > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {marginDelta > 0 ? '▲' : '▼'} {Math.abs(marginDelta).toFixed(1)}%
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Mini before/after bar */}
                        <div className="relative z-10 pt-4">
                            <div className="flex justify-between text-[10px] text-slate-500 mb-1 uppercase tracking-wider">
                                <span>Baseline: ${profitBaseStats.netProfit.toLocaleString()}</span>
                                <span>New</span>
                            </div>
                            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden flex">
                                <div className="h-full bg-slate-600" style={{ width: '50%' }} />
                                <div 
                                    className={`h-full ${profitDelta > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} 
                                    style={{ width: `${Math.min(Math.max(50 + (profitDelta/profitBaseStats.netProfit)*50, 0), 100) - 50}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
