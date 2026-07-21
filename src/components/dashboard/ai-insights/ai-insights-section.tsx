"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Sparkles, ChefHat, TrendingUp, ArrowRight, Lightbulb,
    AlertTriangle, Clock, Coffee, Search, CheckCircle2, Info, Users2, X, Wand2, RefreshCw, Undo2, RotateCcw
} from "lucide-react"
import { salesData, staffData } from "@/lib/mock-data"

// ── Initial Data Definitions ──────────────────────────────────────────────────

const INITIAL_MENU_SUGGESTIONS = [
    {
        id: "menu-1",
        trigger: "Almond Croissant",
        idea: "Almond Croissant French Toast",
        reasoning: "Your Almond Croissants are flying off the shelves! 🔥 Use day-old ones to make a premium French Toast bake — same ingredients, higher margin, and a hot new menu item. Could sell for Rs 450–550 with barely any extra cost.",
        estimatedRevenue: "+Rs 4,500/wk",
        difficulty: "Easy",
        ingredients: ["Day-old Almond Croissants", "Eggs", "Milk", "Vanilla extract"],
        confidence: 94,
        emoji: "🥐",
    },
    {
        id: "menu-2",
        trigger: "Blueberry Muffin",
        idea: "Blueberry Muffin Smoothie Bowl",
        reasoning: "Blueberry Muffins are a bestseller and smoothie bowls are trending. Crumble a muffin on top of a blueberry-acai base — it's a shareable, Instagram-worthy item that uses the same bake you already do.",
        estimatedRevenue: "+Rs 3,200/wk",
        difficulty: "Easy",
        ingredients: ["Blueberry Muffin crumble", "Acai base", "Fresh blueberries", "Honey"],
        confidence: 87,
        emoji: "🫐",
    },
    {
        id: "menu-3",
        trigger: "Avocado Toast",
        idea: "Smashed Avocado Breakfast Wrap",
        reasoning: "Avocado Toast is your top food seller. Wrap that same filling in a warm tortilla with a soft-boiled egg — a handheld version for grab-and-go customers who love the taste but are in a rush.",
        estimatedRevenue: "+Rs 2,800/wk",
        difficulty: "Medium",
        ingredients: ["Avocado spread", "Tortilla wrap", "Egg", "Chilli flakes", "Lemon"],
        confidence: 81,
        emoji: "🥑",
    },
]

const MORE_MENU_POOL = [
    {
        trigger: "Cold Coffee",
        idea: "Cardamom Caramel Iced Latte",
        reasoning: "Cold coffee is high demand during sunny afternoons. Infusing local cardamom into caramel syrup gives a distinct signature flavor with 85% gross margin.",
        estimatedRevenue: "+Rs 3,800/wk",
        difficulty: "Easy",
        ingredients: ["Espresso", "Cardamom syrup", "Milk", "Ice", "Caramel drizzle"],
        confidence: 92,
        emoji: "☕",
    },
    {
        trigger: "Steam MoMo",
        idea: "Crispy Kothey MoMo Platter",
        reasoning: "Steam MoMo orders peak at 6pm. Pan-searing the base creates a dual-texture platter that commands a Rs 80 premium with zero extra inventory.",
        estimatedRevenue: "+Rs 5,200/wk",
        difficulty: "Easy",
        ingredients: ["Steam MoMo", "Sesame Dip", "Chilli Oil", "Spring Onion"],
        confidence: 95,
        emoji: "🥟",
    },
    {
        trigger: "French Fries",
        idea: "Loaded Peri-Peri Masala Fries",
        reasoning: "Fries move steadily all day. Tossing in Peri-Peri spices and topping with melted cheese sauce turns a side dish into a shareable crowd favorite.",
        estimatedRevenue: "+Rs 2,900/wk",
        difficulty: "Easy",
        ingredients: ["French fries", "Peri-peri masala", "Cheddar cheese sauce"],
        confidence: 88,
        emoji: "🍟",
    },
    {
        trigger: "Wai Wai Sadeko",
        idea: "Crunchy Wai Wai Cheese Bhel",
        reasoning: "Wai Wai Sadeko is a top evening snack. Adding diced cheese, roasted peanuts, and tangy tamarind chutney increases check value by 35%.",
        estimatedRevenue: "+Rs 2,400/wk",
        difficulty: "Easy",
        ingredients: ["Wai Wai noodles", "Diced cheese", "Peanuts", "Onion", "Tamarind chutney"],
        confidence: 89,
        emoji: "🍜",
    },
    {
        trigger: "Hot Lemon Honey",
        idea: "Spiced Ginger Honey Immunity Tonic",
        reasoning: "Hot Lemon Honey sells well in cold weather. Adding crushed ginger and lemongrass creates an wellness drink popular with morning walkers.",
        estimatedRevenue: "+Rs 1,900/wk",
        difficulty: "Easy",
        ingredients: ["Fresh lemon", "Honey", "Crushed ginger", "Lemongrass infusion"],
        confidence: 84,
        emoji: "🍋",
    },
]

const INITIAL_SLOW_ITEM_INSIGHTS = [
    {
        id: "slow-1",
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
        id: "slow-2",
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
        id: "slow-3",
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

const MORE_SLOW_POOL = [
    {
        item: "Matcha Oat Cookie",
        emoji: "🍪",
        sales: "5/week",
        change: "-40%",
        margin: "65%",
        verdict: "bundle",
        summary: "Low volume item sitting on the counter. Ingredient cost is already paid.",
        action: "Offer as a Rs 50 add-on with any Green Tea or Milk Tea order at checkout.",
        actionLabel: "Add-on → Tea Combo",
        actionColor: "emerald",
    },
    {
        item: "Veggie Panini",
        emoji: "🥪",
        sales: "7/week",
        change: "-18%",
        margin: "58%",
        verdict: "rework",
        summary: "Slow lunch mover due to plain filling.",
        action: "Grill with Paneer Tikka spread to transform it into a hot spicy lunch favorite.",
        actionLabel: "Rework → Paneer Tikka Panini",
        actionColor: "amber",
    },
    {
        item: "Iced Mint Green Tea",
        emoji: "🍵",
        sales: "6/week",
        change: "-22%",
        margin: "80%",
        verdict: "reposition",
        summary: "High margin item hidden in the drinks menu.",
        action: "Place on table tents as 'Afternoon Refresh' during 2pm-5pm hot hours.",
        actionLabel: "Reposition → Table Tent Highlight",
        actionColor: "blue",
    },
]

const INITIAL_HOUR_INSIGHTS = [
    {
        id: "hour-1",
        type: "slow",
        time: "3pm",
        fill: "13%",
        label: "Deadest Hour",
        summary: "Nearly empty — rent and staff are already paid, so anything you sell is near-pure profit.",
        action: "Run a 3–5pm happy-hour combo to pull in work-from-cafe and student crowd. Push the scone here.",
        color: "rose",
    },
    {
        id: "hour-2",
        type: "slow",
        time: "4–5pm",
        fill: "50%",
        label: "Half Full, Low Spend",
        summary: "People are in but nursing one coffee (avg Rs 79/head).",
        action: "Prompt a snack with every order — Wai Wai Sadeko or Aloo Chop, quick from the kitchen.",
        color: "amber",
    },
    {
        id: "hour-3",
        type: "busy",
        time: "7pm",
        fill: "100%",
        label: "Completely Full",
        summary: "Kitchen is maxed out. Don't add cook time — push drinks the bar handles.",
        action: "Sell Cold Coffee, Lassi, and Lemonade instead. Check goes up, kitchen doesn't notice. No food discounts — you'd flood an already slammed kitchen.",
        color: "emerald",
    },
]

const MORE_HOUR_POOL = [
    {
        type: "slow",
        time: "2pm",
        fill: "25%",
        label: "Post-Lunch Slump",
        summary: "Lunch crowd leaves and floor drops by 75%. Staff capacity is underutilized.",
        action: "Launch a 'Dessert + Beverage' combo at Rs 299 to attract afternoon remote workers.",
        color: "amber",
    },
    {
        type: "busy",
        time: "8pm",
        fill: "95%",
        label: "Dinner Rush Peak",
        summary: "High table turnover pressure. Slow-cooked items bottleneck orders.",
        action: "Promote quick-serve MoMo & starters on digital menus to keep ticket times under 10 mins.",
        color: "emerald",
    },
]

const MORE_SALES_ALERTS = [
    { type: "warning", message: "Weekend evening beverage sales dropped 12%. Check syrup inventory and iced drink prep." },
    { type: "success", message: "Combos priced at Rs 350+ saw a 24% conversion increase during Friday dinner rush!" },
    { type: "info", message: "Customers ordering takeaway via QR codes spend 18% more on add-on appetizers." },
]

const MORE_STAFFING_RECS = [
    {
        title: "Sunday Brunch Surge (11am – 1pm)",
        message: "Floor staff utilization hits 98%. Adding 1 runner reduces table cleaning lag by 4 minutes.",
    },
    {
        title: "Late Afternoon Shift (3pm – 5pm)",
        message: "Kitchen has 60% idle time. Assign prep tasks for evening rush during this window.",
    },
]

interface StateSnapshot {
  menuSuggestions: typeof INITIAL_MENU_SUGGESTIONS
  slowItemInsights: typeof INITIAL_SLOW_ITEM_INSIGHTS
  hourInsights: typeof INITIAL_HOUR_INSIGHTS
  salesAlerts: typeof salesData.recommendations
  staffingRecs: Array<{ title: string; message: string }>
}

export function AIInsightsSection() {
    const [menuSuggestions, setMenuSuggestions] = useState(INITIAL_MENU_SUGGESTIONS)
    const [slowItemInsights, setSlowItemInsights] = useState(INITIAL_SLOW_ITEM_INSIGHTS)
    const [hourInsights, setHourInsights] = useState(INITIAL_HOUR_INSIGHTS)
    const [salesAlerts, setSalesAlerts] = useState(salesData.recommendations)
    const [staffingRecs, setStaffingRecs] = useState([
        {
            title: "Peak Overload (10am – 11am)",
            message: `${staffData[0]?.name || "Lead staff"} handles 55 orders/hour alone during this window. Consider adding 1 additional staff member during this period.`,
        },
        {
            title: "Evening surge (6pm – 7pm)",
            message: "Evening team hit 42 orders/hour with only 2 staff. Recommend rotating a morning barista to cover this window.",
        },
        {
            title: "Top Performer",
            message: `${staffData[0]?.name || "Lead staff"} leads with ${staffData[0]?.orders || 140} orders at a fast fulfillment time. Consider a mentoring program.`,
        },
    ])

    const [history, setHistory] = useState<StateSnapshot[]>([])

    const [suggestionSearch, setSuggestionSearch] = useState("")
    const [suggestionDifficulty, setSuggestionDifficulty] = useState<"All" | "Easy" | "Medium" | "Hard">("All")
    const [toastMessage, setToastMessage] = useState<string | null>(null)
    const [poolIndex, setPoolIndex] = useState(0)

    // Save current snapshot into history before mutating state
    const pushHistory = () => {
        setHistory((prev) => [
            {
                menuSuggestions,
                slowItemInsights,
                hourInsights,
                salesAlerts,
                staffingRecs,
            },
            ...prev.slice(0, 10), // keep up to 10 history steps
        ])
    }

    const handleUndo = () => {
        if (history.length === 0) return
        const [previous, ...rest] = history
        setMenuSuggestions(previous.menuSuggestions)
        setSlowItemInsights(previous.slowItemInsights)
        setHourInsights(previous.hourInsights)
        setSalesAlerts(previous.salesAlerts)
        setStaffingRecs(previous.staffingRecs)
        setHistory(rest)
        triggerToast("Restored previous AI insights view")
    }

    const handleResetAll = () => {
        pushHistory()
        setMenuSuggestions(INITIAL_MENU_SUGGESTIONS)
        setSlowItemInsights(INITIAL_SLOW_ITEM_INSIGHTS)
        setHourInsights(INITIAL_HOUR_INSIGHTS)
        setSalesAlerts(salesData.recommendations)
        setStaffingRecs([
            {
                title: "Peak Overload (10am – 11am)",
                message: `${staffData[0]?.name || "Lead staff"} handles 55 orders/hour alone during this window. Consider adding 1 additional staff member during this period.`,
            },
            {
                title: "Evening surge (6pm – 7pm)",
                message: "Evening team hit 42 orders/hour with only 2 staff. Recommend rotating a morning barista to cover this window.",
            },
            {
                title: "Top Performer",
                message: `${staffData[0]?.name || "Lead staff"} leads with ${staffData[0]?.orders || 140} orders at a fast fulfillment time. Consider a mentoring program.`,
            },
        ])
        setSuggestionSearch("")
        setSuggestionDifficulty("All")
        triggerToast("Reset to original AI insights")
    }

    const triggerToast = (msg: string) => {
        setToastMessage(msg)
        setTimeout(() => setToastMessage(null), 4000)
    }

    // INSTANT GENERATE ALL AI INSIGHTS
    const handleGenerateMoreAll = () => {
        pushHistory()
        setSuggestionSearch("")
        setSuggestionDifficulty("All")

        const nextMenu = {
            id: `menu-gen-${Date.now()}`,
            ...MORE_MENU_POOL[poolIndex % MORE_MENU_POOL.length],
        }
        const nextSlow = {
            id: `slow-gen-${Date.now()}`,
            ...MORE_SLOW_POOL[poolIndex % MORE_SLOW_POOL.length],
        }
        const nextHour = {
            id: `hour-gen-${Date.now()}`,
            ...MORE_HOUR_POOL[poolIndex % MORE_HOUR_POOL.length],
        }
        const nextAlert = MORE_SALES_ALERTS[poolIndex % MORE_SALES_ALERTS.length]
        const nextStaff = MORE_STAFFING_RECS[poolIndex % MORE_STAFFING_RECS.length]

        setPoolIndex((prev) => prev + 1)

        setMenuSuggestions((prev) => [nextMenu, ...prev])
        setSlowItemInsights((prev) => [nextSlow, ...prev])
        setHourInsights((prev) => [nextHour, ...prev])
        setSalesAlerts((prev) => [nextAlert, ...prev])
        setStaffingRecs((prev) => [
            { title: nextStaff.title, message: nextStaff.message },
            ...prev,
        ])

        triggerToast("✨ Generated new AI insights across all categories!")
    }

    // INSTANT GENERATE MORE MENU SUGGESTIONS ONLY
    const handleGenerateMoreMenu = () => {
        pushHistory()
        setSuggestionSearch("")
        setSuggestionDifficulty("All")

        const nextMenu = {
            id: `menu-gen-${Date.now()}`,
            ...MORE_MENU_POOL[(poolIndex + 1) % MORE_MENU_POOL.length],
        }
        setPoolIndex((prev) => prev + 1)
        setMenuSuggestions((prev) => [nextMenu, ...prev])

        triggerToast(`✨ Generated menu idea: ${nextMenu.idea}`)
    }

    // INSTANT GENERATE MORE SLOW ITEM INSIGHTS ONLY
    const handleGenerateMoreSlow = () => {
        pushHistory()
        const nextSlow = {
            id: `slow-gen-${Date.now()}`,
            ...MORE_SLOW_POOL[(poolIndex + 2) % MORE_SLOW_POOL.length],
        }
        setPoolIndex((prev) => prev + 1)
        setSlowItemInsights((prev) => [nextSlow, ...prev])

        triggerToast(`✨ Generated slow item strategy for: ${nextSlow.item}`)
    }

    // INDIVIDUAL CARD DISMISS HANDLERS
    const handleRemoveMenuCard = (id: string, idea: string) => {
        pushHistory()
        setMenuSuggestions((prev) => prev.filter((s) => s.id !== id && s.idea !== idea))
        triggerToast(`Removed "${idea}" suggestion`)
    }

    const handleRemoveSlowCard = (id: string, item: string) => {
        pushHistory()
        setSlowItemInsights((prev) => prev.filter((s) => s.id !== id && s.item !== item))
        triggerToast(`Removed "${item}" slow insight`)
    }

    const handleRemoveHourCard = (id: string, time: string) => {
        pushHistory()
        setHourInsights((prev) => prev.filter((h) => h.id !== id && h.time !== time))
        triggerToast(`Removed ${time} hour insight`)
    }

    const handleRemoveSalesAlert = (idx: number) => {
        pushHistory()
        setSalesAlerts((prev) => prev.filter((_, i) => i !== idx))
        triggerToast("Removed sales alert")
    }

    const handleRemoveStaffRec = (idx: number) => {
        pushHistory()
        setStaffingRecs((prev) => prev.filter((_, i) => i !== idx))
        triggerToast("Removed staffing suggestion")
    }

    const filteredSuggestions = useMemo(() => {
        const q = suggestionSearch.trim().toLowerCase()
        return menuSuggestions.filter((s) => {
            const matchesSearch =
                q === "" ||
                s.idea.toLowerCase().includes(q) ||
                s.trigger.toLowerCase().includes(q) ||
                s.reasoning.toLowerCase().includes(q) ||
                s.ingredients.some((i) => i.toLowerCase().includes(q))
            const matchesDifficulty =
                suggestionDifficulty === "All" || s.difficulty === suggestionDifficulty
            return matchesSearch && matchesDifficulty
        })
    }, [menuSuggestions, suggestionSearch, suggestionDifficulty])

    return (
        <div className="space-y-10">
            {/* Toast Banner for Instant Feedback & Undo */}
            {toastMessage && (
                <div className="bg-gradient-to-r from-violet-800 to-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center justify-between gap-4 animate-in fade-in slide-in-from-top-3 duration-200">
                    <div className="flex items-center gap-3 font-semibold text-sm">
                        <Sparkles className="h-5 w-5 text-amber-300 shrink-0" />
                        <span>{toastMessage}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        {history.length > 0 && (
                            <button
                                onClick={handleUndo}
                                className="bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all"
                            >
                                <Undo2 className="h-3.5 w-3.5" />
                                <span>Undo</span>
                            </button>
                        )}
                        <button
                            onClick={() => setToastMessage(null)}
                            className="text-xs text-slate-300 hover:text-white underline font-medium"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            )}

            {/* Top Global AI Action Bar */}
            <div className="bg-gradient-to-r from-violet-900 via-purple-900 to-slate-900 p-6 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5 border border-violet-800/40">
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <Badge className="bg-violet-500/30 text-violet-200 border-violet-400/30 text-xs px-3 py-1 rounded-full font-bold">
                            AI Co-Pilot Active
                        </Badge>
                        <span className="text-xs text-slate-300 font-medium">Real-time revenue optimizer</span>
                    </div>
                    <h3 className="text-xl font-black text-white tracking-tight">
                        Generate Complete Restaurant Insights
                    </h3>
                    <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                        Instantly refresh all AI recommendations — including high-margin menu creations, slow item fixes, peak hour playbooks, and staffing alerts.
                    </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                    {history.length > 0 && (
                        <Button
                            onClick={handleUndo}
                            variant="outline"
                            className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-semibold rounded-2xl py-6 px-4 flex items-center gap-2"
                        >
                            <Undo2 className="h-4 w-4" />
                            <span>Undo</span>
                        </Button>
                    )}

                    <Button
                        onClick={handleResetAll}
                        variant="outline"
                        className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-semibold rounded-2xl py-6 px-4 flex items-center gap-2"
                        title="Reset to default suggestions"
                    >
                        <RotateCcw className="h-4 w-4" />
                        <span>Reset</span>
                    </Button>

                    <Button
                        onClick={handleGenerateMoreAll}
                        className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold px-6 py-6 rounded-2xl shadow-lg shadow-emerald-900/30 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2.5"
                    >
                        <Wand2 className="h-5 w-5 text-white" />
                        <span>Generate All AI Insights</span>
                    </Button>
                </div>
            </div>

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
                                onChange={(e) => setSuggestionSearch(e.target.value)}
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
                            {["All", "Easy", "Medium", "Hard"].map((d) => (
                                <button
                                    key={d}
                                    onClick={() => setSuggestionDifficulty(d as "All" | "Easy" | "Medium" | "Hard")}
                                    className={"px-3 py-1.5 text-xs font-semibold rounded-md transition-all " + (suggestionDifficulty === d ? "bg-white text-violet-700 shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50")}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>

                        {menuSuggestions.length > INITIAL_MENU_SUGGESTIONS.length && (
                            <Button
                                onClick={() => {
                                    pushHistory()
                                    setMenuSuggestions(INITIAL_MENU_SUGGESTIONS)
                                    triggerToast("Reset menu suggestions to default")
                                }}
                                variant="outline"
                                className="border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold"
                            >
                                Reset Menu ({menuSuggestions.length})
                            </Button>
                        )}

                        <Button
                            onClick={handleGenerateMoreMenu}
                            className="bg-violet-600 hover:bg-violet-700 text-white shadow-md shadow-violet-200 font-semibold active:scale-95 transition-transform"
                        >
                            <Wand2 className="h-4 w-4 mr-2" />
                            Generate More Ideas
                        </Button>
                    </div>
                </div>

                {(suggestionSearch.trim() !== "" || suggestionDifficulty !== "All") && (
                    <p className="text-xs text-slate-500 mb-4">
                        Showing <span className="font-semibold text-slate-700">{filteredSuggestions.length}</span> of {menuSuggestions.length} ideas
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
                        {filteredSuggestions.map((suggestion) => (
                            <Card key={suggestion.id || suggestion.idea} className="group relative overflow-hidden bg-white border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                {/* Dismiss / Remove Button */}
                                <button
                                    onClick={() => handleRemoveMenuCard(suggestion.id || "", suggestion.idea)}
                                    title="Remove this suggestion"
                                    className="absolute top-3 right-3 z-20 w-6 h-6 rounded-full bg-slate-100/80 hover:bg-rose-100 text-slate-400 hover:text-rose-600 flex items-center justify-center transition-colors"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>

                                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                                <CardHeader className="pb-3 pt-5 relative z-10 pr-10">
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
                                            {suggestion.ingredients.map((ing) => (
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
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center shadow-md shadow-rose-200">
                            <AlertTriangle className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Slow Item Insights</h3>
                            <p className="text-sm text-slate-500">Actionable fixes for your underperforming menu items</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {slowItemInsights.length > INITIAL_SLOW_ITEM_INSIGHTS.length && (
                            <Button
                                onClick={() => {
                                    pushHistory()
                                    setSlowItemInsights(INITIAL_SLOW_ITEM_INSIGHTS)
                                    triggerToast("Reset slow item fixes")
                                }}
                                variant="outline"
                                className="border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold"
                            >
                                Reset ({slowItemInsights.length})
                            </Button>
                        )}
                        <Button
                            onClick={handleGenerateMoreSlow}
                            variant="outline"
                            className="border-rose-200 text-rose-700 hover:bg-rose-50 font-semibold shadow-xs flex items-center gap-2"
                        >
                            <RefreshCw className="h-4 w-4 text-rose-500" />
                            <span>Generate More Slow Fixes</span>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    {slowItemInsights.map((insight) => (
                        <div key={insight.id || insight.item} className="group relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
                            {/* Dismiss Button */}
                            <button
                                onClick={() => handleRemoveSlowCard(insight.id || "", insight.item)}
                                title="Remove this insight"
                                className="absolute top-3 right-3 z-20 w-6 h-6 rounded-full bg-slate-100/80 hover:bg-rose-100 text-slate-400 hover:text-rose-600 flex items-center justify-center transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>

                            <div className={"absolute top-0 inset-x-0 h-1 " + (insight.actionColor === "amber" ? "bg-gradient-to-r from-amber-400 to-orange-500" : insight.actionColor === "blue" ? "bg-gradient-to-r from-blue-400 to-indigo-500" : insight.actionColor === "emerald" ? "bg-gradient-to-r from-emerald-400 to-teal-500" : "bg-gradient-to-r from-violet-400 to-purple-500")} />
                            <div className="p-5 pt-6 pr-10">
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
                                <div className={"p-3 rounded-xl text-xs leading-relaxed font-medium border " + (insight.actionColor === "amber" ? "bg-amber-50 text-amber-800 border-amber-100" : insight.actionColor === "blue" ? "bg-blue-50 text-blue-800 border-blue-100" : insight.actionColor === "emerald" ? "bg-emerald-50 text-emerald-800 border-emerald-100" : "bg-violet-50 text-violet-800 border-violet-100")}>
                                    <div className="flex items-start gap-2">
                                        <Lightbulb className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                        <span>{insight.action}</span>
                                    </div>
                                </div>
                                <div className={"mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-lg " + (insight.actionColor === "amber" ? "bg-amber-500 text-white" : insight.actionColor === "blue" ? "bg-blue-500 text-white" : insight.actionColor === "emerald" ? "bg-emerald-600 text-white" : "bg-violet-500 text-white")}>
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
                    {hourInsights.map((hour) => (
                        <div key={hour.id || hour.time} className="group relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
                            {/* Dismiss Button */}
                            <button
                                onClick={() => handleRemoveHourCard(hour.id || "", hour.time)}
                                title="Remove this hour playbook"
                                className="absolute top-3 right-3 z-20 w-6 h-6 rounded-full bg-slate-100/80 hover:bg-rose-100 text-slate-400 hover:text-rose-600 flex items-center justify-center transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>

                            <div className="p-5 pr-10">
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
                    {salesAlerts.map((rec, i) => (
                        <div key={i} className={"group relative flex items-start justify-between gap-3 p-4 rounded-xl border " + (rec.type === "warning" ? "bg-amber-50/60 border-amber-100" : rec.type === "success" ? "bg-emerald-50/60 border-emerald-100" : "bg-blue-50/60 border-blue-100")}>
                            <div className="flex items-start gap-3">
                                {rec.type === "warning"
                                    ? <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                    : rec.type === "success"
                                        ? <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                        : <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />}
                                <p className="text-sm text-slate-700 leading-relaxed pr-6">{rec.message}</p>
                            </div>

                            <button
                                onClick={() => handleRemoveSalesAlert(i)}
                                title="Remove alert"
                                className="text-slate-400 hover:text-rose-600 p-1 rounded-md hover:bg-white/80 transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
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
                    {staffingRecs.map((item, idx) => (
                        <div key={idx} className="group relative p-4 rounded-xl bg-white border border-amber-100 shadow-sm pr-8">
                            <button
                                onClick={() => handleRemoveStaffRec(idx)}
                                title="Remove recommendation"
                                className="absolute top-3 right-3 text-slate-300 hover:text-rose-600 p-1 rounded-md hover:bg-slate-100 transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                            <p className="text-sm text-slate-700 leading-relaxed">
                                <strong className="text-slate-900">{item.title}:</strong> {item.message}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
