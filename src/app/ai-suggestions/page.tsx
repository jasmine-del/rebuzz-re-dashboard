"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { 
  Sparkles, 
  Calculator, 
  ChefHat, 
  BadgePercent, 
  Package, 
  TrendingUp, 
  Coins, 
  ArrowRight, 
  Building2, 
  Coffee, 
  ArrowUpRight, 
  Copy, 
  Check, 
  Download, 
  ChevronRight,
  Info,
  Calendar,
  Flame,
  AlertTriangle
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// --- TYPES ---
type SuggestionTab = "market" | "menu" | "marketing" | "inventory"

export default function AISuggestionsPage() {
  const [activeTab, setActiveTab] = useState<SuggestionTab>("market")
  const [copiedFormula, setCopiedFormula] = useState(false)

  // --- CALC STATE: Cafe ---
  const [cafeCount, setCafeCount] = useState(50)
  const [avgReviews, setAvgReviews] = useState(800)
  const [attachRate, setAttachRate] = useState(15) // percentage

  // --- CALC STATE: Hotel ---
  const [hotelCount, setHotelCount] = useState(10)
  const [avgRooms, setAvgRooms] = useState(120)
  const [occupancy, setOccupancy] = useState(75) // percentage
  const [itemsPerGuest, setItemsPerGuest] = useState(1.2)

  // --- MENU STATE: Sliders for price simulation ---
  const [frenchToastPrice, setFrenchToastPrice] = useState(10.0)
  const [smoothieBowlPrice, setSmoothieBowlPrice] = useState(8.5)
  const [avocadoWrapPrice, setAvocadoWrapPrice] = useState(12.0)

  // --- CALC LOGIC ---
  // Cafe Volume Proxy:
  // Baseline: 200 reviews = ~120 customers/day
  // Scale factor: 2000 reviews = ~800 customers/day (~7x increase)
  // Formula: daily customers per cafe = Math.round(40 + (reviews * 0.38))
  const estimatedDailyCustomersPerCafe = useMemo(() => {
    return Math.round(40 + (avgReviews * 0.38))
  }, [avgReviews])

  const monthlyCafeDemand = useMemo(() => {
    // cafes * customers/day * attach_rate_pct * 30 days
    return Math.round(cafeCount * estimatedDailyCustomersPerCafe * (attachRate / 100) * 30)
  }, [cafeCount, estimatedDailyCustomersPerCafe, attachRate])

  const monthlyHotelDemand = useMemo(() => {
    // hotels * rooms * occupancy_pct * items_per_guest * 30 days
    return Math.round(hotelCount * avgRooms * (occupancy / 100) * itemsPerGuest * 30)
  }, [hotelCount, avgRooms, occupancy, itemsPerGuest])

  const totalMarketSize = useMemo(() => {
    return monthlyCafeDemand + monthlyHotelDemand
  }, [monthlyCafeDemand, monthlyHotelDemand])

  const copyPitchToClipboard = () => {
    const pitch = `Defensible B2B Monthly Market Sizing Estimate:
- Cafe Demand: ${monthlyCafeDemand.toLocaleString()} units/month (${cafeCount} cafes, avg ${avgReviews} Google reviews/proxying ${estimatedDailyCustomersPerCafe} daily customers, attach rate: ${attachRate}%)
- Hotel Demand: ${monthlyHotelDemand.toLocaleString()} units/month (${hotelCount} hotels, avg ${avgRooms} rooms, ${occupancy}% occupancy, ${itemsPerGuest} items/guest)
- Total defensible monthly unit demand: ${totalMarketSize.toLocaleString()} units.`

    navigator.clipboard.writeText(pitch)
    setCopiedFormula(true)
    setTimeout(() => setCopiedFormula(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2.5">
            <Sparkles className="h-8 w-8 text-indigo-500" />
            AI Suggestions Hub
          </h2>
          <p className="text-slate-500">Consolidated smart recommendations and market calculators powered by live operations data.</p>
        </div>
      </div>

      {/* Tabs Layout */}
      <div className="flex flex-col gap-6">
        <div className="flex border-b border-slate-200 overflow-x-auto pb-px">
          <div className="flex gap-2">
            {[
              { id: "market", label: "B2B Market Sizing", icon: Calculator, color: "text-blue-500 bg-blue-50" },
              { id: "menu", label: "Menu Optimization", icon: ChefHat, color: "text-emerald-500 bg-emerald-50" },
              { id: "marketing", label: "Marketing Campaigns", icon: BadgePercent, color: "text-purple-500 bg-purple-50" },
              { id: "inventory", label: "Inventory & Restock", icon: Package, color: "text-amber-500 bg-amber-50" }
            ].map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as SuggestionTab)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive 
                      ? "border-indigo-600 text-slate-900 bg-slate-50/50" 
                      : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Tab Content Rendering */}
        <div className="min-h-[500px]">
          {/* TAB 1: B2B MARKET SIZING */}
          {activeTab === "market" && (
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Left & Middle Column: Calculators */}
              <div className="lg:col-span-2 space-y-6">
                {/* Cafe Model */}
                <Card className="shadow-sm border-slate-200">
                  <CardHeader className="pb-4 bg-slate-50/50 rounded-t-2xl border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                        <Coffee className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base font-bold">Cafe Target Calculator</CardTitle>
                        <CardDescription>Google reviews act as a proxy for customer volume</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    {/* Cafe Count */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-slate-700">Target Cafes</span>
                        <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-xs">{cafeCount} venues</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="100" 
                        value={cafeCount}
                        onChange={(e) => setCafeCount(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                    </div>

                    {/* Avg Reviews */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-slate-700">Avg Google Reviews per Cafe</span>
                        <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-xs">{avgReviews.toLocaleString()} reviews</span>
                      </div>
                      <input 
                        type="range" 
                        min="50" 
                        max="3000" 
                        step="50"
                        value={avgReviews}
                        onChange={(e) => setAvgReviews(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Low volume (~200 reviews)</span>
                        <span>High volume (2,000+ reviews)</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex gap-2.5 items-start mt-2">
                        <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-500 leading-relaxed">
                          A cafe with 2,000+ reviews does 5–10x the daily volume of one with 200 reviews. At <strong className="text-slate-800">{avgReviews.toLocaleString()} reviews</strong>, we estimate <strong className="text-slate-800">{estimatedDailyCustomersPerCafe}</strong> customers/day.
                        </p>
                      </div>
                    </div>

                    {/* Attach Rate */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-slate-700">Bakery Attach Rate</span>
                        <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-xs">{attachRate}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="10" 
                        max="25" 
                        value={attachRate}
                        onChange={(e) => setAttachRate(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Minimal attachment (10%)</span>
                        <span>Strong attachment (25%)</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-500">Estimated Cafe Unit Demand</span>
                      <span className="text-xl font-bold text-slate-900">{monthlyCafeDemand.toLocaleString()} <span className="text-xs font-normal text-slate-500">units/mo</span></span>
                    </div>
                  </CardContent>
                </Card>

                {/* Hotel Model */}
                <Card className="shadow-sm border-slate-200">
                  <CardHeader className="pb-4 bg-slate-50/50 rounded-t-2xl border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-emerald-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base font-bold">Hotel Target Calculator</CardTitle>
                        <CardDescription>Occupancy rate and breakfast attachment volume</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-6">
                    {/* Hotel Count */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-slate-700">Target Hotels</span>
                        <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-xs">{hotelCount} hotels</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="50" 
                        value={hotelCount}
                        onChange={(e) => setHotelCount(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                      />
                    </div>

                    {/* Avg Rooms */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-slate-700">Avg Room Count per Hotel</span>
                        <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-xs">{avgRooms} rooms</span>
                      </div>
                      <input 
                        type="range" 
                        min="20" 
                        max="500" 
                        step="10"
                        value={avgRooms}
                        onChange={(e) => setAvgRooms(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                      />
                    </div>

                    {/* Occupancy Rate */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-slate-700">Avg Occupancy Rate</span>
                        <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-xs">{occupancy}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="20" 
                        max="100" 
                        value={occupancy}
                        onChange={(e) => setOccupancy(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                      />
                    </div>

                    {/* Bakery items per guest */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-semibold text-slate-700">Breakfast Bakery Items per Guest</span>
                        <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-xs">{itemsPerGuest} items</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="3.0" 
                        step="0.1"
                        value={itemsPerGuest}
                        onChange={(e) => setItemsPerGuest(Number(e.target.value))}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                      />
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-500">Estimated Hotel Unit Demand</span>
                      <span className="text-xl font-bold text-slate-900">{monthlyHotelDemand.toLocaleString()} <span className="text-xs font-normal text-slate-500">units/mo</span></span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Investor pitch & Summary */}
              <div className="space-y-6">
                <Card className="shadow-lg border-indigo-200 bg-gradient-to-b from-indigo-50/70 to-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
                  <CardHeader className="pb-4">
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-100/60 w-fit px-2 py-0.5 rounded">
                      Investor Ready
                    </span>
                    <CardTitle className="text-xl font-bold text-slate-900 mt-2">B2B Market Size Summary</CardTitle>
                    <CardDescription>Defensible monthly unit demand calculations for pitch decks or partner meetings.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Combined Total */}
                    <div className="bg-white rounded-2xl p-5 border border-indigo-100 shadow-sm space-y-1">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Monthly Unit Volume</span>
                      <div className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                        {totalMarketSize.toLocaleString()}
                      </div>
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
                        <ArrowUpRight className="h-3 w-3" />
                        Defensible forecast volume
                      </span>
                    </div>

                    {/* Breakdown */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Forecast Composition</h4>
                      
                      <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                        <span className="text-slate-600 flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                          Cafe Target Segment
                        </span>
                        <span className="font-bold text-slate-800">{monthlyCafeDemand.toLocaleString()} units</span>
                      </div>

                      <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                        <span className="text-slate-600 flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                          Hotel Target Segment
                        </span>
                        <span className="font-bold text-slate-800">{monthlyHotelDemand.toLocaleString()} units</span>
                      </div>
                    </div>

                    {/* Quick actions */}
                    <div className="pt-2 flex flex-col gap-2">
                      <Button 
                        onClick={copyPitchToClipboard}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl h-11 flex items-center justify-center gap-2"
                      >
                        {copiedFormula ? (
                          <>
                            <Check className="h-4 w-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copy Investor Summary
                          </>
                        )}
                      </Button>
                      <Button variant="outline" className="w-full text-slate-600 border-slate-200 hover:bg-slate-50 font-semibold rounded-xl h-11 flex items-center justify-center gap-2">
                        <Download className="h-4 w-4" />
                        Export Data Sheets
                      </Button>
                    </div>

                    {/* Pitch Template preview */}
                    <div className="bg-slate-900 rounded-xl p-4 text-[11px] font-mono text-slate-400 space-y-2 overflow-auto max-h-40 shadow-inner">
                      <p className="text-slate-400">// Copy-paste this formula in your deck:</p>
                      <p className="text-slate-200">"Total B2B demand estimation is calculated at <strong className="text-white">{totalMarketSize.toLocaleString()} units/month</strong>.</p>
                      <p className="text-slate-300">Cafes: {cafeCount} venues * {estimatedDailyCustomersPerCafe} daily visitors * {attachRate}% attaches * 30 days = {monthlyCafeDemand.toLocaleString()} units/mo.</p>
                      <p className="text-slate-300">Hotels: {hotelCount} venues * {avgRooms} rooms * {occupancy}% occupancies * {itemsPerGuest} attach * 30 days = {monthlyHotelDemand.toLocaleString()} units/mo."</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* TAB 2: MENU SUGGESTIONS */}
          {activeTab === "menu" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Menu Engineering & Innovation</h3>
                  <p className="text-xs text-slate-400">Expand your menu using raw ingredients or items you already stock</p>
                </div>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm">
                  Generate New Recipe Idea
                </Button>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* French Toast Card */}
                <Card className="shadow-sm border-slate-200 overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="h-1.5 w-full bg-emerald-500" />
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div className="text-3xl">🥐</div>
                        <Badge className="bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100 font-semibold text-xs">
                          94% Confidence
                        </Badge>
                      </div>
                      <CardTitle className="text-lg font-bold text-slate-800 mt-2">Almond Croissant French Toast</CardTitle>
                      <CardDescription>Triggered by Almond Croissant demand spike</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Almond Croissants are your best seller. Bake day-old croissants in eggs, milk, and vanilla. Increases margins and keeps waste to 0%.
                      </p>
                      
                      {/* Interactive Price simulator */}
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2">
                        <div className="flex justify-between items-center text-[11px] font-semibold text-slate-500">
                          <span>SIMULATED SELLING PRICE</span>
                          <span className="text-emerald-700 text-xs font-bold">${frenchToastPrice.toFixed(2)}</span>
                        </div>
                        <input 
                          type="range" 
                          min="7.0" 
                          max="15.0" 
                          step="0.5"
                          value={frenchToastPrice}
                          onChange={(e) => setFrenchToastPrice(Number(e.target.value))}
                          className="w-full h-1 bg-slate-200 rounded appearance-none cursor-pointer accent-emerald-600"
                        />
                        <div className="flex justify-between text-[9px] text-slate-400">
                          <span>Cost: $2.00/unit</span>
                          <span>Weekly Profit: ${Math.round(35 * (frenchToastPrice - 2.00))}</span>
                        </div>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ingredients</span>
                        <div className="flex flex-wrap gap-1">
                          {["Almond Croissants", "Eggs", "Milk", "Vanilla extract"].map(ing => (
                            <span key={ing} className="text-[10px] bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-600">{ing}</span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </div>
                  <CardContent className="pt-0 pb-6 border-t border-slate-50 mt-4 pt-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">Revenue potential:</span>
                    <span className="text-sm font-bold text-emerald-600">+$340/week</span>
                  </CardContent>
                </Card>

                {/* Smoothie Bowl Card */}
                <Card className="shadow-sm border-slate-200 overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="h-1.5 w-full bg-emerald-500" />
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div className="text-3xl">🫐</div>
                        <Badge className="bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100 font-semibold text-xs">
                          87% Confidence
                        </Badge>
                      </div>
                      <CardTitle className="text-lg font-bold text-slate-800 mt-2">Blueberry Muffin Smoothie Bowl</CardTitle>
                      <CardDescription>Triggered by Blueberry Muffin sales velocity</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Crumble fresh muffin over acai and organic blueberry purée. Great for Instagram-ready plating, using muffins already baked.
                      </p>
                      
                      {/* Interactive Price simulator */}
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2">
                        <div className="flex justify-between items-center text-[11px] font-semibold text-slate-500">
                          <span>SIMULATED SELLING PRICE</span>
                          <span className="text-emerald-700 text-xs font-bold">${smoothieBowlPrice.toFixed(2)}</span>
                        </div>
                        <input 
                          type="range" 
                          min="6.0" 
                          max="12.0" 
                          step="0.5"
                          value={smoothieBowlPrice}
                          onChange={(e) => setSmoothieBowlPrice(Number(e.target.value))}
                          className="w-full h-1 bg-slate-200 rounded appearance-none cursor-pointer accent-emerald-600"
                        />
                        <div className="flex justify-between text-[9px] text-slate-400">
                          <span>Cost: $1.50/unit</span>
                          <span>Weekly Profit: ${Math.round(25 * (smoothieBowlPrice - 1.50))}</span>
                        </div>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ingredients</span>
                        <div className="flex flex-wrap gap-1">
                          {["Blueberry Muffin", "Acai Base", "Fresh Blueberries", "Honey"].map(ing => (
                            <span key={ing} className="text-[10px] bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-600">{ing}</span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </div>
                  <CardContent className="pt-0 pb-6 border-t border-slate-50 mt-4 pt-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">Revenue potential:</span>
                    <span className="text-sm font-bold text-emerald-600">+$210/week</span>
                  </CardContent>
                </Card>

                {/* Wrap Card */}
                <Card className="shadow-sm border-slate-200 overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="h-1.5 w-full bg-emerald-500" />
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div className="text-3xl">🥑</div>
                        <Badge className="bg-emerald-100 text-emerald-800 border-none hover:bg-emerald-100 font-semibold text-xs">
                          81% Confidence
                        </Badge>
                      </div>
                      <CardTitle className="text-lg font-bold text-slate-800 mt-2">Avocado Breakfast Wrap</CardTitle>
                      <CardDescription>Triggered by Avocado Toast volume</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Wrap avocado toast paste, chilli flakes, lemon, and soft-boiled egg in flat tortilla. Portable, grab-and-go morning product.
                      </p>
                      
                      {/* Interactive Price simulator */}
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2">
                        <div className="flex justify-between items-center text-[11px] font-semibold text-slate-500">
                          <span>SIMULATED SELLING PRICE</span>
                          <span className="text-emerald-700 text-xs font-bold">${avocadoWrapPrice.toFixed(2)}</span>
                        </div>
                        <input 
                          type="range" 
                          min="8.0" 
                          max="16.0" 
                          step="0.5"
                          value={avocadoWrapPrice}
                          onChange={(e) => setAvocadoWrapPrice(Number(e.target.value))}
                          className="w-full h-1 bg-slate-200 rounded appearance-none cursor-pointer accent-emerald-600"
                        />
                        <div className="flex justify-between text-[9px] text-slate-400">
                          <span>Cost: $3.00/unit</span>
                          <span>Weekly Profit: ${Math.round(20 * (avocadoWrapPrice - 3.00))}</span>
                        </div>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ingredients</span>
                        <div className="flex flex-wrap gap-1">
                          {["Avocado Spread", "Soft-boiled Egg", "Tortilla wrap", "Chilli flakes"].map(ing => (
                            <span key={ing} className="text-[10px] bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-600">{ing}</span>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </div>
                  <CardContent className="pt-0 pb-6 border-t border-slate-50 mt-4 pt-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">Revenue potential:</span>
                    <span className="text-sm font-bold text-emerald-600">+$180/week</span>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* TAB 3: MARKETING CAMPAIGNS */}
          {activeTab === "marketing" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Targeted Growth Campaigns</h3>
                  <p className="text-xs text-slate-400">Increase order ticket sizes and customer retention metrics</p>
                </div>
                <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-sm">
                  <Link href="/offers/create">
                    Open Campaign Builder <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: "Win Back Inactive Customers",
                    desc: "20% off for customers inactive 30+ days",
                    reason: "38 VIP customers at churn risk — a targeted 20% discount could recover Rs. 15,000+ in monthly revenue.",
                    metrics: "38 customers • Churn Risk",
                    badge: "Retention",
                    url: "/offers/create"
                  },
                  {
                    title: "Espresso + Croissant Combo Bundle",
                    desc: "Combo breakfast deal at Rs. 350 (save Rs. 80)",
                    reason: "These items are frequently purchased together in the morning. Bundling drives a ~8% average ticket increase.",
                    metrics: "+8% morning volume",
                    badge: "Upsell",
                    url: "/offers/create"
                  },
                  {
                    title: "Flash Afternoon Happy Hour",
                    desc: "15% off all cold beverages between 2-4 PM",
                    reason: "Your daily sales heatmaps show a 40% traffic dip between 2-4 PM. This flash promo stimulates afternoon visits.",
                    metrics: "+18% traffic growth",
                    badge: "Traffic Boost",
                    url: "/offers/create"
                  },
                  {
                    title: "Dashain Festival Special",
                    desc: "Buy 1 Get 1 on all lattes during Dashain festival week",
                    reason: "Dashain holiday is coming up in 12 days. Capitalize on family shopping rushes and heavy high-street traffic.",
                    metrics: "Holiday season",
                    badge: "Festival",
                    url: "/offers/create"
                  },
                  {
                    title: "Loyalty Points Booster",
                    desc: "3x loyalty points on all transactions this weekend",
                    reason: "Over 614 active loyalty members. A points boost could drive 25% more visits without decreasing product margins.",
                    metrics: "614 members targeted",
                    badge: "Loyalty",
                    url: "/offers/create"
                  }
                ].map((promo, idx) => (
                  <Card key={idx} className="shadow-sm hover:shadow border-slate-200 transition-all">
                    <CardContent className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <div className="space-y-1.5 max-w-3xl">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none font-bold text-[10px]">
                            {promo.badge}
                          </Badge>
                          <span className="text-xs text-slate-400 font-semibold">{promo.metrics}</span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900">{promo.title}</h4>
                        <p className="text-xs font-semibold text-slate-700">{promo.desc}</p>
                        <p className="text-xs text-slate-500 leading-relaxed flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-purple-500 shrink-0" />
                          {promo.reason}
                        </p>
                      </div>
                      <Button asChild className="bg-slate-100 hover:bg-purple-600 hover:text-white text-slate-700 rounded-xl transition-all self-end md:self-center shrink-0 border border-slate-200 hover:border-purple-600 h-9 font-semibold text-xs px-4">
                        <Link href={promo.url}>Apply Promo</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: INVENTORY RESTOCK */}
          {activeTab === "inventory" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Predictive Restock & Supply Audit</h3>
                  <p className="text-xs text-slate-400">Demand forecast algorithms alerting stock outages before they happen</p>
                </div>
                <Button asChild variant="outline" className="border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 rounded-xl">
                  <Link href="/inventory">Go to Inventory Panel</Link>
                </Button>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* Supply Alerts Card */}
                <Card className="shadow-sm border-slate-200">
                  <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50 rounded-t-2xl">
                    <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
                      <AlertTriangle className="h-4.5 w-4.5 text-red-500" /> Urgent Restock Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                      {[
                        { item: "Oat Milk (1L Packs)", rec: "+15 units", urgency: "High", color: "text-red-600 bg-red-50", reason: "Out of stock last Sunday by 2 PM. Simulated phantom revenue leakage: $120." },
                        { item: "Premium Espresso Beans", rec: "+2 bags (10kg)", urgency: "High", color: "text-red-600 bg-red-50", reason: "At current weekend rush velocity, beans will completely run out by Sunday 4 PM." },
                        { item: "Paper Cups (12oz)", rec: "+100 units", urgency: "Medium", color: "text-amber-600 bg-amber-50", reason: "Dipped below minimum safety threshold. Current stock satisfies only 3 days." },
                        { item: "Caramel Syrup", rec: "+0 units (Skip)", urgency: "Low", color: "text-slate-500 bg-slate-100", reason: "Overstocked. Do not reorder. Recommended promotion: Caramel Macchiato special." }
                      ].map((alert, idx) => (
                        <div key={idx} className="p-4 flex items-start gap-3">
                          <div className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 mt-0.5 ${alert.color}`}>
                            {alert.urgency}
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between items-center gap-4">
                              <span className="text-sm font-bold text-slate-800">{alert.item}</span>
                              <span className="text-xs font-bold text-slate-900">{alert.rec}</span>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">{alert.reason}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Overstock Optimization */}
                <Card className="shadow-sm border-slate-200">
                  <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50 rounded-t-2xl">
                    <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
                      <Coins className="h-4.5 w-4.5 text-indigo-500" /> Overstock / Expiration Reductions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 space-y-4">
                    <div className="p-3.5 bg-indigo-50/60 border border-indigo-100 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5">
                        <Flame className="h-4 w-4 text-indigo-600" />
                        <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wide">Vanilla Latte Promo Idea</h4>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Vanilla Syrup inventory is 40% above historical average. We have a Vanilla Latte promotion ready in Tab 3 that targets loyalty members to clear this.
                      </p>
                    </div>

                    <div className="p-3.5 bg-amber-50/60 border border-amber-100 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-amber-700" />
                        <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide">Matcha Expiration Risk</h4>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Matcha powder has been stagnant for 5 days. Expiring in 28 days. Recommended action: 2x points on matcha products during the weekday afternoon.
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                      <span>Total locked capital in overstock:</span>
                      <span className="font-bold text-slate-900">$480.00</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
