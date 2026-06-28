"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { heatmapData, heatmapDays, heatmapTimes } from "./data"
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

export function DayTimeHeatmap() {
    // Determine min/max for color scaling
    const profits = heatmapData.map(d => d.profit);
    const min = Math.min(...profits);
    const max = Math.max(...profits);
    const range = max - min || 1;

    // Helper to get color intensity
    const getColor = (profit: number) => {
        const intensity = (profit - min) / range;
        // Map intensity 0-1 to emerald scale (e.g. emerald-100 to emerald-700)
        // RGB for emerald-50: 236 253 245
        // RGB for emerald-600: 5 150 105
        
        // Let's use HSL interpolation for cleaner code. Emerald is ~160 hue.
        // Lightness goes from 95% down to 35%
        const l = 95 - (intensity * 60);
        return `hsl(160, 84%, ${l}%)`;
    };

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Day × Time Profit Heatmap</CardTitle>
                <CardDescription>Average profit generation by hour and day of week</CardDescription>
            </CardHeader>
            <CardContent>
                <TooltipProvider>
                    <div className="flex flex-col gap-1 overflow-x-auto">
                        <div className="flex gap-1 mb-1">
                            <div className="w-10 shrink-0" /> {/* Empty corner */}
                            {heatmapTimes.map(time => (
                                <div key={time} className="flex-1 text-center text-[10px] font-medium text-slate-400">
                                    {time}
                                </div>
                            ))}
                        </div>
                        
                        {heatmapDays.map(day => (
                            <div key={day} className="flex gap-1 items-center">
                                <div className="w-10 shrink-0 text-[10px] font-medium text-slate-500 text-right pr-2">
                                    {day}
                                </div>
                                {heatmapTimes.map(time => {
                                    const slot = heatmapData.find(d => d.day === day && d.time === time);
                                    const profit = slot?.profit || 0;
                                    
                                    return (
                                        <Tooltip key={`${day}-${time}`} delayDuration={100}>
                                            <TooltipTrigger asChild>
                                                <div 
                                                    className="flex-1 h-8 rounded-sm transition-transform hover:scale-110 hover:z-10 cursor-pointer shadow-sm border border-slate-900/5"
                                                    style={{ backgroundColor: getColor(profit) }}
                                                />
                                            </TooltipTrigger>
                                            <TooltipContent className="bg-slate-900 border-none shadow-xl">
                                                <div className="text-xs">
                                                    <p className="text-slate-300 font-medium mb-1">{day} @ {time}</p>
                                                    <p className="font-bold text-white">Avg Profit: <span className="text-emerald-400">${profit}</span></p>
                                                </div>
                                            </TooltipContent>
                                        </Tooltip>
                                    )
                                })}
                            </div>
                        ))}
                    </div>
                </TooltipProvider>

                {/* Legend */}
                <div className="mt-6 flex items-center justify-end gap-2 text-xs text-slate-500">
                    <span>Low</span>
                    <div className="flex gap-0.5">
                        {[0, 0.25, 0.5, 0.75, 1].map(i => {
                            const p = min + (range * i);
                            return <div key={i} className="w-4 h-4 rounded-sm" style={{ backgroundColor: getColor(p) }} />
                        })}
                    </div>
                    <span>High Profit</span>
                </div>
            </CardContent>
        </Card>
    )
}
