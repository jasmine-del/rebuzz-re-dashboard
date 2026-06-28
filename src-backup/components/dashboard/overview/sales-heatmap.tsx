"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { heatmapData } from "@/lib/mock-data"

// Interpolate between two hex colors at a ratio 0–1
function lerpHex(from: string, to: string, t: number): string {
    const f = parseInt(from.slice(1), 16)
    const e = parseInt(to.slice(1), 16)
    const fr = (f >> 16) & 0xff, fg = (f >> 8) & 0xff, fb = f & 0xff
    const er = (e >> 16) & 0xff, eg = (e >> 8) & 0xff, eb = e & 0xff
    const r = Math.round(fr + (er - fr) * t)
    const g = Math.round(fg + (eg - fg) * t)
    const b = Math.round(fb + (eb - fb) * t)
    return `rgb(${r},${g},${b})`
}

export function SalesHeatmap() {
    const [tooltip, setTooltip] = useState<{ day: string; hour: string; value: number } | null>(null)

    const { hours, days, values } = heatmapData
    const allValues = values.flat()
    const maxVal = Math.max(...allValues)
    const minVal = Math.min(...allValues)

    const colorLow = "#eff6ff"  // very light blue
    const colorMid = "#3b82f6"  // medium blue
    const colorHigh = "#1e3a8a"  // deep navy

    const getColor = (v: number) => {
        const t = (v - minVal) / (maxVal - minVal)
        if (t < 0.5) return lerpHex(colorLow, colorMid, t * 2)
        return lerpHex(colorMid, colorHigh, (t - 0.5) * 2)
    }

    const getTextColor = (v: number) => {
        const t = (v - minVal) / (maxVal - minVal)
        return t > 0.45 ? "#ffffff" : "#1e3a8a"
    }

    return (
        <Card className="shadow-sm border-slate-200">
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="text-slate-800">Sales Activity Heatmap</CardTitle>
                        <CardDescription>Order counts by day of week and hour — darker = busier</CardDescription>
                    </div>
                    {/* Legend */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
                        <span>Low</span>
                        <div className="flex">
                            {[0, 0.2, 0.4, 0.6, 0.8, 1].map(t => (
                                <div key={t} className="w-5 h-4 first:rounded-l last:rounded-r"
                                    style={{ backgroundColor: getColor(minVal + t * (maxVal - minVal)) }} />
                            ))}
                        </div>
                        <span>High</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <div className="min-w-[640px]">
                        {/* Hour headers */}
                        <div className="flex mb-1 ml-10">
                            {hours.map(h => (
                                <div key={h} className="flex-1 text-center text-[10px] text-slate-400 font-medium">{h}</div>
                            ))}
                        </div>

                        {/* Heatmap grid */}
                        <div className="space-y-1">
                            {days.map((day, di) => (
                                <div key={day} className="flex items-center gap-0">
                                    <div className="w-10 text-xs text-slate-500 font-medium shrink-0 text-right pr-2">{day}</div>
                                    <div className="flex flex-1 gap-0.5">
                                        {hours.map((hour, hi) => {
                                            const val = values[di][hi]
                                            const isHovered = tooltip?.day === day && tooltip?.hour === hour
                                            return (
                                                <div
                                                    key={hour}
                                                    className="flex-1 h-8 rounded flex items-center justify-center text-[10px] font-bold cursor-pointer transition-all duration-150 relative"
                                                    style={{
                                                        backgroundColor: getColor(val),
                                                        color: getTextColor(val),
                                                        transform: isHovered ? "scale(1.15)" : "scale(1)",
                                                        zIndex: isHovered ? 10 : 1,
                                                        boxShadow: isHovered ? "0 4px 12px -2px rgba(0,0,0,0.25)" : "none",
                                                    }}
                                                    onMouseEnter={() => setTooltip({ day, hour, value: val })}
                                                    onMouseLeave={() => setTooltip(null)}
                                                >
                                                    {val}
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Floating tooltip */}
                        {tooltip && (
                            <div className="mt-3 flex items-center gap-2 text-sm text-slate-700 bg-slate-900 text-white px-4 py-2 rounded-lg w-fit">
                                <span className="font-semibold">{tooltip.day} @ {tooltip.hour}:</span>
                                <span className="text-blue-300 font-bold">{tooltip.value} orders</span>
                            </div>
                        )}

                        {/* Footer stats */}
                        <div className="mt-4 grid grid-cols-3 gap-3 pt-3 border-t border-slate-100">
                            <div className="text-center">
                                <div className="text-xs text-slate-400 mb-1">Peak Slot</div>
                                <div className="text-sm font-bold text-slate-900">Sat @ 10am</div>
                                <div className="text-xs text-blue-600 font-medium">88 orders</div>
                            </div>
                            <div className="text-center">
                                <div className="text-xs text-slate-400 mb-1">Quietest Slot</div>
                                <div className="text-sm font-bold text-slate-900">Tue @ 7am</div>
                                <div className="text-xs text-slate-500 font-medium">6 orders</div>
                            </div>
                            <div className="text-center">
                                <div className="text-xs text-slate-400 mb-1">Busiest Day</div>
                                <div className="text-sm font-bold text-slate-900">Saturday</div>
                                <div className="text-xs text-emerald-600 font-medium">686 total orders</div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
