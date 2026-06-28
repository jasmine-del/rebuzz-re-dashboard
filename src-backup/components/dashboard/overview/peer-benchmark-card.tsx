"use client"

import { useBenchmark } from "@/components/benchmark-provider"
import { getBenchmark, getBenchmarkComparisonLabel, OUR_CAFE_MOCK } from "@/lib/benchmark"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EyeOff, Users, ArrowUpRight, ArrowDownRight, Minus, Eye } from "lucide-react"

export function PeerBenchmarkCard() {
    const { optedOut, setOptedOut, segment, setSegment } = useBenchmark()

    const ticketBench = getBenchmark("avgTicket", segment, optedOut)
    const custBench = getBenchmark("dailyCustomers", segment, optedOut)
    const afternoonBench = getBenchmark("afternoonSales", segment, optedOut)

    const renderMetric = (label: string, ourVal: number, bench: any, format: (v: number) => string) => {
        if (!bench) {
            return (
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-500 font-medium uppercase">{label}</span>
                    <span className="text-sm text-slate-400 italic">Not enough data</span>
                </div>
            )
        }
        const cmp = getBenchmarkComparisonLabel(ourVal, bench)
        const isAbove = cmp === "above"
        const isBelow = cmp === "below"
        
        return (
            <div className="flex flex-col gap-1 p-3 rounded-lg bg-white border border-slate-200 shadow-sm relative overflow-hidden">
                <span className="text-xs text-slate-500 font-medium uppercase">{label}</span>
                <div className="flex items-end gap-2">
                    <span className="text-xl font-bold text-slate-900">{format(ourVal)}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider flex items-center mb-1 px-1.5 py-0.5 rounded ${isAbove ? "bg-emerald-100 text-emerald-700" : isBelow ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-600"}`}>
                        {isAbove ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : isBelow ? <ArrowDownRight className="w-3 h-3 mr-0.5" /> : <Minus className="w-3 h-3 mr-0.5" />}
                        {cmp}
                    </span>
                </div>
                <div className="text-[10px] text-slate-400 mt-2 flex flex-col sm:flex-row justify-between pt-2 border-t border-slate-50">
                    <span>Peers: {format(bench.median)}</span>
                    <span>Range: {format(bench.p25)} - {format(bench.p75)}</span>
                </div>
            </div>
        )
    }

    return (
        <Card className="shadow-sm border-indigo-100 bg-gradient-to-br from-indigo-50/50 to-white relative overflow-hidden">
            <CardHeader className="pb-3 border-b border-indigo-100/50 bg-white/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <CardTitle className="flex items-center gap-2 text-indigo-900">
                        <Users className="w-5 h-5 text-indigo-500" />
                        How You Compare
                    </CardTitle>
                    <CardDescription className="text-indigo-900/60 mt-1 max-w-md">Blended peer benchmarking based on similar cafes in your area.</CardDescription>
                </div>
                
                <div className="flex items-center gap-2">
                    <Button 
                        variant={optedOut ? "default" : "outline"}
                        size="sm"
                        onClick={() => setOptedOut(!optedOut)}
                        className={`text-xs ${optedOut ? 'bg-slate-800 text-white hover:bg-slate-900' : 'text-indigo-600 border-indigo-200 hover:bg-indigo-50'}`}
                    >
                        {optedOut ? <Eye className="w-3 h-3 mr-1.5" /> : <EyeOff className="w-3 h-3 mr-1.5" />}
                        {optedOut ? "Enable Benchmarks" : "Opt Out"}
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 space-y-6">
                {optedOut ? (
                    <div className="flex flex-col items-center justify-center py-6 text-center animate-in fade-in">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <EyeOff className="w-8 h-8 text-slate-400" />
                        </div>
                        <h4 className="text-slate-700 font-bold">You have opted out of Benchmarking</h4>
                        <p className="text-sm text-slate-500 max-w-md mt-2 leading-relaxed">
                            Opting out hides your data from the aggregate pool, but it also disables benchmarking features for your cafe (contribute-to-see). Enable benchmarking to see how you stack up!
                        </p>
                    </div>
                ) : (
                    <div className="animate-in fade-in space-y-6">
                        <div className="flex flex-wrap gap-4 items-center bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/50">
                            <span className="text-xs font-semibold text-indigo-800">Peer Segment:</span>
                            <Select value={segment.size} onValueChange={(v: any) => setSegment({...segment, size: v})}>
                                <SelectTrigger className="w-[130px] h-8 text-xs bg-white border-indigo-100">
                                    <SelectValue placeholder="Size" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Any Size</SelectItem>
                                    <SelectItem value="small">Small</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="large">Large</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select value={segment.priceRange} onValueChange={(v: any) => setSegment({...segment, priceRange: v})}>
                                <SelectTrigger className="w-[130px] h-8 text-xs bg-white border-indigo-100">
                                    <SelectValue placeholder="Price Range" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Any Price</SelectItem>
                                    <SelectItem value="low">Low Price</SelectItem>
                                    <SelectItem value="medium">Medium Price</SelectItem>
                                    <SelectItem value="high">High Price</SelectItem>
                                </SelectContent>
                            </Select>
                            
                            {ticketBench ? (
                                <span className="text-xs text-indigo-600 ml-auto bg-white px-2.5 py-1 rounded-md shadow-sm border border-indigo-100 font-medium flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    Pool: {ticketBench.sampleSize} cafes
                                </span>
                            ) : (
                                <span className="text-xs text-amber-600 ml-auto bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200 font-medium">
                                    Not enough data
                                </span>
                            )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {renderMetric("Avg Ticket", OUR_CAFE_MOCK.metrics.avgTicket, ticketBench, v => `$${v.toFixed(2)}`)}
                            {renderMetric("Daily Customers", OUR_CAFE_MOCK.metrics.dailyCustomers, custBench, v => v.toString())}
                            {renderMetric("Afternoon Sales", OUR_CAFE_MOCK.metrics.afternoonSales, afternoonBench, v => `$${v.toFixed(0)}`)}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
