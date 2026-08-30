"use client"

import { OverviewSection } from "@/components/dashboard/overview/overview-section"
import { GrowthTracker } from "@/components/dashboard/overview/growth-tracker"
import { SalesHeatmap } from "@/components/dashboard/overview/sales-heatmap"
import { useState } from "react"
import { Calendar, Download, TrendingUp, LayoutDashboard, Flame, Monitor, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { BenchmarkProvider } from "@/components/benchmark-provider"

export default function DashboardPage() {
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop')

  return (
    <BenchmarkProvider>
      <div className={`mx-auto space-y-8 animate-in fade-in duration-500 ${deviceView === 'mobile' ? 'max-w-[375px] border-x border-slate-100 min-h-[800px] shadow-sm my-8 rounded-[2rem] border-y px-4 py-8 overflow-hidden' : 'max-w-7xl'}`}>
        {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Overview</h2>
          <p className="text-slate-500">Welcome back, Jasmine. Here&apos;s what&apos;s happening with Rebuzz POS today.</p>
        </div>
        <div className="flex bg-slate-200/50 p-0.5 rounded-lg border border-slate-200/50 w-fit">
          <button 
            onClick={() => setDeviceView('desktop')}
            className={`p-1.5 rounded-md transition-colors flex items-center justify-center ${deviceView === 'desktop' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setDeviceView('mobile')}
            className={`p-1.5 rounded-md transition-colors flex items-center justify-center ${deviceView === 'mobile' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Section tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <div className="flex items-center justify-between border-b pb-1">
          <TabsList className="bg-transparent p-0 gap-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg px-4 py-2 text-sm font-medium flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="growth" className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg px-4 py-2 text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Growth Tracker
            </TabsTrigger>
            <TabsTrigger value="heatmap" className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg px-4 py-2 text-sm font-medium flex items-center gap-2">
              <Flame className="h-4 w-4" />
              Heatmap
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Filter By:</span>
            <Select defaultValue="week">
              <SelectTrigger className="h-8 w-[120px] text-xs">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="day">Past 24h</SelectItem>
                <SelectItem value="week">Past Week</SelectItem>
                <SelectItem value="month">Past Month</SelectItem>
                <SelectItem value="year">Past Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <TabsContent value="overview" className="space-y-8 mt-0">
          <OverviewSection />
        </TabsContent>

        <TabsContent value="growth" className="space-y-8 mt-0">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-1">Growth Tracker</h3>
            <p className="text-sm text-slate-500 mb-6">Month-over-month and year-over-year performance analysis.</p>
            <GrowthTracker />
          </div>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-8 mt-0">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-1">Sales Activity Heatmap</h3>
            <p className="text-sm text-slate-500 mb-6">Visualize peak traffic windows by day and hour to optimize staffing and promotions.</p>
            <SalesHeatmap />
          </div>
        </TabsContent>
      </Tabs>
    </div>
    </BenchmarkProvider>
  )
}
