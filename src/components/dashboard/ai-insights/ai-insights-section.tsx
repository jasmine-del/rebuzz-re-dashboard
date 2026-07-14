"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
    Sparkles, ChefHat, TrendingUp, ArrowRight, Lightbulb,
    AlertTriangle, Clock, Coffee, Search, CheckCircle2, Info, Users2, X
} from "lucide-react"
import { salesData, staffData } from "@/lib/mock-data"

// ── AI Menu Suggestions ────────────────────────────────────────────────────────
const MENU_SUGGESTIONS = [
    {
        trigger: "Almond Croissant",
        idea: "Almond Croissant French Toast",
        reasoning: "Your Almond Croissants are flying off the shelves! 🔥 Use day-old ones to make a premium French Toast bake — same ingredients, higher margin, and a hot new menu item. Could sell for $9–11 with barely any extra cost.",
        estimatedRevenue: "+$340/wk",
        difficulty: "Easy",
        ingredients: ["Day-old Almond Croissants", "Eggs", "Milk", "Vanilla extract"],
        confidence: 94,
        emoji: "🥐",
    },
    {
        trigger: "Blueberry Muffin",
        idea: "Blueberry Muffin Smoothie Bowl",
        reasoning: "Blueberry Muffins are a bestseller and smoothie bowls are trending. Crumble a muffin on top of a blueberry-acai base — it's a shareable, Instagram-worthy item that uses the same bake you already do.",
        estimatedRevenue: "+$210/wk",
        difficulty: "Easy",
        ingredients: ["Blueberry Muffin crumble", "Acai base", "Fresh blueberries", "Honey"],
        confidence: 87,
        emoji: "🫐",
    },
    {
        trigger: "Avocado Toast",
        idea: "Smashed Avocado Breakfast Wrap",
        reasoning: "Avocado Toast is your top food seller. Wrap that same filling in a warm tortilla with a soft-boiled egg — a handheld version for grab-and-go customers who love the taste but are in a rush.",
        estimatedRevenue: "+$180/wk",
        difficulty: "Medium",
        ingredients: ["Avocado spread", "Tortilla wrap", "Egg", "Chilli flakes", "Lemon"],
        confidence: 81,
        emoji: "🥑",
    },
]

// ── Slow item insights ─────────────────────────────────────────────────────────
const SLOW_ITEM_INSIGHTS = [
    {
        item: "Gluten-Free Brownie",
        emoji: "🍫",
        sales: "8/week",
        change: "-27%",
        margin: "50%",
        verdict: "rework-or-cut",
        summary: "Margin's thin at 50% and sales are dropping fast. Don't promote as-is.",
        action: "Rework into a Brownie Shake using the ice cream you already stock — or drop it to free up prep and shelf space.",
        actionLabel: "Rework → Brownie Shake",
        actionColor: "amber",
    },
    {
        item: "Herbal Tea Scone",
        emoji: "🫖",
        sales: "10/week",
        change: "-33%",
        margin: "High",
        verdict: "bundle",
        summary: "Down 33% and buried at the bottom of the menu. Near-zero sell cost in your dead hours.",
        action: "Bundle it with Cold Coffee as an afternoon combo and push it 3–5pm when the cafe is nearly empty. The sale costs almost nothing then.",
        actionLabel: "Bundle → Afternoon Combo",
        actionColor: "blue",
    },
    {
        item: "Blueberry Muffin",
        emoji: "🫐",
        sales: "Steady",
        change: "Morning only",
        margin: "Good",
        verdict: "reposition",
        summary: "Steady seller but only moves in the morning. Missing out on the rest of the day.",
        action: "Feature it higher on the menu and pair it with coffee to stretch sales past the breakfast rush.",
        actionLabel: "Reposition → All-Day Menu",
        actionColor: "violet",
    },
]

// ── Hour-by-hour playbook ──────────────────────────────────────────────────────
const HOUR_INSIGHTS = [
    {
        type: "slow",
        time: "3pm",
        fill: "13%",
        label: "Deadest Hour",
        summary: "Nearly empty — rent and staff are already paid, so anything you sell is near-pure profit.",
        action: "Run a 3–5pm happy-hour combo to pull in work-from-cafe and student crowd. Push the scone here.",
        color: "rose",
    },
    {
        type: "slow",
        time: "4–5pm",
        fill: "50%",
        label: "Half Full, Low Spend",
        summary: "People are in but nursing one coffee (avg Rs 79/head).",
        action: "Prompt a snack with every order — Wai Wai Sadeko or Aloo Chop, quick from the kitchen.",
        color: "amber",
    },
    {
        type: "busy",
        time: "7pm",
        fill: "100%",
        label: "Completely Full",
        summary: "Kitchen is maxed out. Don't add cook time — push drinks the bar handles.",
        action: "Sell Cold Coffee, Lassi, and Lemonade instead. Check goes up, kitchen doesn't notice. No food discounts — you'd flood an already slammed kitchen.",
        color: "emerald",
    },
]

export function AIInsightsSection() {
    const [suggestionSearch, setSuggestionSearch] = useState("")
    const [suggestionDifficulty, setSuggestionDifficulty] = useState<"All" | "Easy" | "Medium" | "Hard">("All")

    const filteredSuggestions = useMemo(() => {
        const q = suggestionSearch.trim().toLowerCase()
        return MENU_SUGGESTIONS.filter(s => {
            const matchesSearch =
                q === "" ||
                s.idea.toLowerCase().includes(q) ||
                s.trigger.toLowerCase().includes(q) ||
                s.reasoning.toLowerCase().includes(q) ||
                s.ingredients.some(i => i.toLowerCase().includes(q))
            const matchesDifficulty = suggestionDifficulty === "All" || s.difficulty === suggestionDifficulty
            return matchesSearch && matchesDifficulty
        })
    }, [suggestionSearch, suggestionDifficulty])

    const topStaff = useMemo(() => [...staffData].sort((a, b) => b.orders - a.orders)[0], [])

    return (
        <div className="space-y-10">

            {/* ── AI Menu Suggestions ── */}
            <section>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-md shadow-violet-200">
                            <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">AI Menu Suggestions</h3>
                            <p className="text-sm text-slate-500">Smart new ideas derived from your best-sellers</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                placeholder="Search ideas or ingredients..."
                                className="pl-9 pr-8 w-[240px] bg-white border-slate-200 focus-visible:ring-violet-500"
                                value={suggestionSearch}
                                onChange={e => setSuggestionSearch(e.target.value)}
                            />
                            {suggestionSearch && (
                                <button
                                    type="button"
                                    onClick={() => setSuggestionSearch("")}
                                    aria-label="Clear search"
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
                            {["All", "Easy", "Medium", "Hard"].map(d => (
                                <button
                                    key={d}
                                    onClick={() => setSuggestionDifficulty(d as "All" | "Easy" | "Medium" | "Hard")}
                                    className={"px-3 py-1.5 text-xs font-semibold rounded-md transition-all " + (suggestionDifficulty === d ? "bg-white text-violet-700 shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50")}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {(suggestionSearch.trim() !== "" || suggestionDifficulty !== "All") && (
                    <p className="text-xs text-slate-500 mb-4">
                        Showing <span className="font-semibold text-slate-700">{filteredSuggestions.length}</span> of {MENU_SUGGESTIONS.length} ideas
                        {suggestionSearch.trim() !== "" && <> for “<span className="font-semibold text-slate-700">{suggestionSearch.trim()}</span>”</>}
                    </p>
                )}

                {filteredSuggestions.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200 border-dashed">
                        <p className="text-slate-500 font-medium">No ideas match your search.</p>
                        <button
                            type="button"
                            onClick={() => { setSuggestionSearch(""); setSuggestionDifficulty("All") }}
                            className="mt-3 text-sm font-semibold text-violet-600 hover:text-violet-800 transition-colors"
                        >
                            Clear search &amp; filters
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-5 lg:grid-cols-3">
                        {filteredSuggestions.map((suggestion, idx) => (
                            <Card key={idx} className="group relative overflow-hidden bg-white border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                                <CardHeader className="pb-3 pt-5 relative z-10">
                                    <div className="flex items-start justify-between gap-3 mb-2">
                                        <div className="flex items-center gap-3">
                                            <div className="h-12 w-12 rounded-2xl bg-violet-50 flex items-center justify-center text-2xl shadow-inner border border-violet-100/50 group-hover:scale-105 transition-transform">
                                                {suggestion.emoji}
                                            </div>
                                            <div>
                                                <CardTitle className="text-base leading-tight group-hover:text-violet-700 transition-colors">
                                                    {suggestion.idea}
                                                </CardTitle>
                                                <div className="flex items-center gap-1.5 mt-1.5">
                                                    <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-none font-bold shadow-sm text-[10px]">
                                                        {suggestion.estimatedRevenue}
                                                    </Badge>
                                                    <Badge variant="outline" className="text-slate-500 border-slate-200 bg-white shadow-sm text-[10px]">
                                                        {suggestion.difficulty}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                        <Badge className="bg-gradient-to-r from-violet-600 to-purple-600 text-white border-none shadow-sm shrink-0 text-[10px]">
                                            {suggestion.confidence}% match
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4 relative z-10">
                                    <p className="text-sm text-slate-600 leading-relaxed">{suggestion.reasoning}</p>
                                    <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-100 group-hover:border-violet-100 transition-colors">
                                        <div className="flex items-center gap-2 mb-2.5">
                                            <ChefHat className="h-4 w-4 text-violet-500" />
                                            <span className="text-xs font-bold text-slate-700 tracking-wide">INGREDIENTS</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {suggestion.ingredients.map(ing => (
                                                <span key={ing} className="text-xs bg-white border border-slate-200 shadow-sm rounded-md px-2 py-1 text-slate-600 font-medium group-hover:border-violet-200 transition-colors">
                                                    {ing}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-medium text-violet-600 bg-violet-50 p-2.5 rounded-lg border border-violet-100/50">
                                        <TrendingUp className="h-4 w-4 text-violet-500" />
                                        <span>Triggered by <span className="font-bold">{suggestion.trigger}</span> demand spike</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </section>

            {/* ── Slow Item Insights ── */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shadow-md shadow-rose-200">
                        <AlertTriangle className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Slow Item Insights</h3>
                        <p className="text-sm text-slate-500">Actionable fixes for your underperforming menu items</p>
                    </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    {SLOW_ITEM_INSIGHTS.map(insight => (
                        <div key={insight.item} className="group relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
                            <div className={"absolute top-0 inset-x-0 h-1 " + (insight.actionColor === "amber" ? "bg-gradient-to-r from-amber-400 to-orange-500" : insight.actionColor === "blue" ? "bg-gradient-to-r from-blue-400 to-indigo-500" : "bg-gradient-to-r from-violet-400 to-purple-500")} />
                            <div className="p-5 pt-6">
                                <div className="flex items-start gap-3 mb-3">
                                    <div className="text-3xl">{insight.emoji}</div>
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm leading-tight">{insight.item}</div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Badge className="bg-red-100 text-red-700 border-none text-[10px] font-bold px-2">{insight.change}</Badge>
                                            <span className="text-[10px] text-slate-400 font-medium">{insight.sales}</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed mb-4">{insight.summary}</p>
                                <div className={"p-3 rounded-xl text-xs leading-relaxed font-medium border " + (insight.actionColor === "amber" ? "bg-amber-50 text-amber-800 border-amber-100" : insight.actionColor === "blue" ? "bg-blue-50 text-blue-800 border-blue-100" : "bg-violet-50 text-violet-800 border-violet-100")}>
                                    <div className="flex items-start gap-2">
                                        <Lightbulb className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                        <span>{insight.action}</span>
                                    </div>
                                </div>
                                <div className={"mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-lg " + (insight.actionColor === "amber" ? "bg-amber-500 text-white" : insight.actionColor === "blue" ? "bg-blue-500 text-white" : "bg-violet-500 text-white")}>
                                    <ArrowRight className="h-3 w-3" />
                                    {insight.actionLabel}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Hour-by-Hour Playbook ── */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-md">
                        <Clock className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Hour-by-Hour Playbook</h3>
                        <p className="text-sm text-slate-500">What to do when your cafe is dead — and when it's packed</p>
                    </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    {HOUR_INSIGHTS.map(hour => (
                        <div key={hour.time} className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
                            <div className="p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={"px-3 py-1.5 rounded-xl font-black text-xl " + (hour.color === "rose" ? "bg-rose-100 text-rose-700" : hour.color === "amber" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700")}>
                                            {hour.time}
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-900 text-sm">{hour.label}</div>
                                            <div className={"text-xs font-semibold " + (hour.color === "rose" ? "text-rose-500" : hour.color === "amber" ? "text-amber-500" : "text-emerald-500")}>
                                                {hour.fill} full · {hour.type === "slow" ? "Slow hour" : "Busy hour"}
                                            </div>
                                        </div>
                                    </div>
                                    <Badge className={"border-none text-[10px] font-bold " + (hour.type === "slow" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700")}>
                                        {hour.type === "slow" ? "⚠ Slow" : "🔥 Busy"}
                                    </Badge>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed mb-3">{hour.summary}</p>
                                <div className={"p-3 rounded-xl text-xs leading-relaxed font-medium border " + (hour.color === "rose" ? "bg-rose-50 text-rose-800 border-rose-100" : hour.color === "amber" ? "bg-amber-50 text-amber-800 border-amber-100" : "bg-emerald-50 text-emerald-800 border-emerald-100")}>
                                    <div className="flex items-start gap-2">
                                        <Coffee className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                        <span>{hour.action}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom-line banner */}
                <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 p-6 flex items-start gap-5">
                    <div className="shrink-0 bg-white/10 p-3 rounded-xl">
                        <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <div className="text-white font-bold text-base mb-1.5">AI Bottom Line</div>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Your afternoons are dead and your slow scone fits there — push a{" "}
                            <span className="text-white font-semibold">scone + cold coffee combo 3–5pm</span>.
                            Don't push your 7pm rush harder;{" "}
                            <span className="text-white font-semibold">sell drinks instead</span>.
                            And the brownie's losing money —{" "}
                            <span className="text-white font-semibold">rework it or cut it</span>.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Sales Recommendations & Alerts ── */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-200">
                        <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Sales Recommendations &amp; Alerts</h3>
                        <p className="text-sm text-slate-500">Auto-generated insights from sales performance analysis</p>
                    </div>
                </div>

                <div className="grid gap-3">
                    {salesData.recommendations.map((rec, i) => (
                        <div key={i} className={"flex items-start gap-3 p-4 rounded-xl border " + (rec.type === "warning" ? "bg-amber-50/60 border-amber-100" : rec.type === "success" ? "bg-emerald-50/60 border-emerald-100" : "bg-blue-50/60 border-blue-100")}>
                            {rec.type === "warning"
                                ? <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                : rec.type === "success"
                                    ? <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                    : <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />}
                            <p className="text-sm text-slate-700 leading-relaxed">{rec.message}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Staffing Recommendations ── */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-md shadow-amber-200">
                        <Users2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Staffing Recommendations</h3>
                        <p className="text-sm text-slate-500">Coverage and performance suggestions from your floor data</p>
                    </div>
                </div>

                <div className="grid gap-3 lg:grid-cols-3">
                    <div className="p-4 rounded-xl bg-white border border-amber-100 shadow-sm">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            <strong className="text-slate-900">Peak Overload (10am – 11am):</strong> {topStaff.name} handles 55 orders/hour alone during this window. Consider adding 1 additional staff member during this period.
                        </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-amber-100 shadow-sm">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            <strong className="text-slate-900">Evening surge (6pm – 7pm):</strong> Evening team hit 42 orders/hour with only 2 staff. Recommend rotating a morning barista to cover this window.
                        </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-amber-100 shadow-sm">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            <strong className="text-slate-900">Top Performer:</strong> {topStaff.name} leads with {topStaff.orders} orders at a {topStaff.avgTime} avg fulfillment time and a {topStaff.feedback} rating. Consider a mentoring program.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}
