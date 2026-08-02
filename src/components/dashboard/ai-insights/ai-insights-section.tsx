"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Sparkles, ChefHat, TrendingUp, ArrowRight, Lightbulb,
    AlertTriangle, Clock, Coffee, Search, CheckCircle2, Info, Users2, X, Wand2, RefreshCw, RotateCcw, Star,
    BadgePercent, HeartHandshake, CalendarDays, Send, ArrowUpRight, ArrowDownRight
} from "lucide-react"
import Link from "next/link"
import { salesData, staffData } from "@/lib/mock-data"
import { OCCASIONS, formatAdToBs } from "@/lib/bs-calendar"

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

const INITIAL_PRICING_INSIGHTS = [
    {
        id: "price-1",
        item: "Steam MoMo",
        emoji: "🥟",
        current: 180,
        suggested: 210,
        direction: "raise",
        impact: "+Rs 6,300/mo",
        note: "Sells out by 7pm most days, and demand barely dipped after the last Rs 20 increase — a classic inelastic item. Rs 210 still undercuts nearby competitors.",
        confidence: 91,
    },
    {
        id: "price-2",
        item: "Cold Brew",
        emoji: "🧊",
        current: 320,
        suggested: 280,
        direction: "drop",
        impact: "+Rs 3,400/mo",
        note: "Highly price-sensitive: units fell 31% after the last hike. Dropping to Rs 280 should recover the lost afternoon volume and more than pay for itself.",
        confidence: 84,
    },
    {
        id: "price-3",
        item: "Cheese Garlic Naan",
        emoji: "🫓",
        current: 220,
        suggested: 250,
        direction: "raise",
        impact: "+Rs 2,100/mo",
        note: "An attach-rate item — it's ordered alongside mains and customers rarely check its price separately. Safe margin lift with near-zero volume risk.",
        confidence: 88,
    },
]

const MORE_PRICING_POOL = [
    {
        item: "Fresh Lemonade",
        emoji: "🍋",
        current: 150,
        suggested: 180,
        direction: "raise",
        impact: "+Rs 1,800/mo",
        note: "Summer demand spike incoming. The last two hot seasons showed zero volume loss at Rs 180.",
        confidence: 86,
    },
    {
        item: "Chicken Sizzler",
        emoji: "🍳",
        current: 650,
        suggested: 620,
        direction: "drop",
        impact: "+Rs 2,600/mo",
        note: "Sits just above a psychological price barrier. At Rs 620 it becomes the anchor dish that pulls in larger dinner groups.",
        confidence: 79,
    },
]

const INITIAL_RETENTION_INSIGHTS = [
    {
        id: "ret-1",
        name: "Ramesh K.",
        tag: "Regular · 2x/week",
        lastVisit: "18 days ago",
        avgSpend: "Rs 850/visit",
        usual: "Cappuccino + Almond Croissant",
        risk: "high",
        suggestion: "Send a 'we miss you' message with a free pastry on his next coffee. Costs ~Rs 60, protects roughly Rs 6,800/mo of visits.",
    },
    {
        id: "ret-2",
        name: "Priya S.",
        tag: "VIP · weekend groups",
        lastVisit: "12 days ago",
        avgSpend: "Rs 4,200/visit",
        usual: "Family lunch, 6–8 covers",
        risk: "medium",
        suggestion: "Offer a reserved Cabin table for this Saturday. Her group bookings are among your best weekend margins.",
    },
    {
        id: "ret-3",
        name: "Blue Tower office crowd",
        tag: "Lunch group · 5-6 pax",
        lastVisit: "9 days ago",
        avgSpend: "Rs 2,100/visit",
        usual: "Thali set + Lassi round",
        risk: "medium",
        suggestion: "Their visits halved since the road construction started. A 10% office-lunch code sent via Viber could win the group back.",
    },
]

const MORE_RETENTION_POOL = [
    {
        name: "Sujata M.",
        tag: "Morning regular",
        lastVisit: "21 days ago",
        avgSpend: "Rs 420/visit",
        usual: "Milk Tea + Sel Roti",
        risk: "high",
        suggestion: "She switched to a competitor after the tea price rise. A loyalty card (buy 5, get 1 free) usually wins back habitual morning customers.",
    },
    {
        name: "College group (St. Xavier's)",
        tag: "Evening snackers",
        lastVisit: "14 days ago",
        avgSpend: "Rs 1,300/visit",
        usual: "Wai Wai Sadeko + Cold Drinks",
        risk: "medium",
        suggestion: "Exam season ended — they have free evenings again. A student combo posted on Instagram brings this table of 8 back.",
    },
]

// One prep tip per festival id; fallback used for the rest
const FESTIVAL_PREP_TIPS: Record<string, string> = {
    dashain: "Family-feast season. Pre-stock meat and festive staples, plan a Dashain family platter, and lock staff leave rotas now — everyone asks at once.",
    tihar: "Sweets and lights sell best: prep mithai gift boxes and evening deals, and decorate early — foot traffic follows the lights.",
    chhath: "Riverside crowds mean early-morning trade. Open earlier, push warm drinks and fasting-friendly items.",
    "new-year-bs": "Resolution season — launch the new menu and loyalty program while everyone is trying new places.",
    holi: "High footfall, quick service wins. Push cold drinks, lassi, and grab-and-go snacks; protect furniture near entrances.",
}
const FESTIVAL_PREP_DEFAULT = "Festival foot traffic spikes. Prep a themed combo, schedule extra evening staff, and post the offer 3–4 days ahead."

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

const INITIAL_STAFFING_RECS = [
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
]

export function AIInsightsSection() {
    const [menuSuggestions, setMenuSuggestions] = useState(INITIAL_MENU_SUGGESTIONS)
    const [slowItemInsights, setSlowItemInsights] = useState(INITIAL_SLOW_ITEM_INSIGHTS)
    const [hourInsights, setHourInsights] = useState(INITIAL_HOUR_INSIGHTS)
    const [salesAlerts, setSalesAlerts] = useState(salesData.recommendations)
    const [staffingRecs, setStaffingRecs] = useState(INITIAL_STAFFING_RECS)

    const [pricingInsights, setPricingInsights] = useState(INITIAL_PRICING_INSIGHTS)
    const [retentionInsights, setRetentionInsights] = useState(INITIAL_RETENTION_INSIGHTS)

    const [suggestionSearch, setSuggestionSearch] = useState("")
    const [suggestionDifficulty, setSuggestionDifficulty] = useState<"All" | "Easy" | "Medium" | "Hard">("All")
    const [toastMessage, setToastMessage] = useState<string | null>(null)
    const [poolIndex, setPoolIndex] = useState(0)

    // Upcoming festivals from the BS calendar, with countdowns; revealed 3 at a time
    const [festivalCount, setFestivalCount] = useState(3)
    const allUpcomingFestivals = useMemo(() => {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        return OCCASIONS
            .map((occ) => ({ occ, ...occ.getDates() }))
            .filter((f) => new Date(f.startDate + "T00:00:00") >= today)
            .sort((a, b) => a.startDate.localeCompare(b.startDate))
            .map((f) => ({
                ...f,
                daysUntil: Math.round((new Date(f.startDate + "T00:00:00").getTime() - today.getTime()) / 86400000),
            }))
    }, [])
    const upcomingFestivals = allUpcomingFestivals.slice(0, festivalCount)
    // shortlist is keyed by idea name so it survives regenerate/reset cycles
    const [shortlisted, setShortlisted] = useState<string[]>([])

    const toggleShortlist = (idea: string) => {
        setShortlisted((prev) =>
            prev.includes(idea) ? prev.filter((i) => i !== idea) : [...prev, idea]
        )
    }

    // Banner stats: live counts + estimated weekly uplift across menu ideas
    const totalInsights =
        menuSuggestions.length + slowItemInsights.length + hourInsights.length +
        salesAlerts.length + staffingRecs.length + pricingInsights.length +
        retentionInsights.length + upcomingFestivals.length
    const weeklyUplift = menuSuggestions.reduce((sum, s) => {
        const m = s.estimatedRevenue.match(/[\d,]+/)
        return sum + (m ? parseInt(m[0].replace(/,/g, ""), 10) : 0)
    }, 0)

    const triggerToast = (msg: string) => {
        setToastMessage(msg)
        setTimeout(() => setToastMessage(null), 3000)
    }

    const handleResetAll = () => {
        setMenuSuggestions(INITIAL_MENU_SUGGESTIONS)
        setSlowItemInsights(INITIAL_SLOW_ITEM_INSIGHTS)
        setHourInsights(INITIAL_HOUR_INSIGHTS)
        setSalesAlerts(salesData.recommendations)
        setStaffingRecs(INITIAL_STAFFING_RECS)
        setPricingInsights(INITIAL_PRICING_INSIGHTS)
        setRetentionInsights(INITIAL_RETENTION_INSIGHTS)
        setFestivalCount(3)
        setSuggestionSearch("")
        setSuggestionDifficulty("All")
        triggerToast("Reset to default AI insights")
    }

    // PER-SECTION RESET HANDLERS
    const handleResetMenu = () => {
        setMenuSuggestions(INITIAL_MENU_SUGGESTIONS)
        setSuggestionSearch("")
        setSuggestionDifficulty("All")
        triggerToast("Menu suggestions reset to defaults")
    }

    const handleResetSlow = () => {
        setSlowItemInsights(INITIAL_SLOW_ITEM_INSIGHTS)
        triggerToast("Slow item insights reset to defaults")
    }

    const handleResetHour = () => {
        setHourInsights(INITIAL_HOUR_INSIGHTS)
        triggerToast("Hour-by-hour playbook reset to defaults")
    }

    const handleResetPricing = () => {
        setPricingInsights(INITIAL_PRICING_INSIGHTS)
        triggerToast("Pricing opportunities reset to defaults")
    }

    const handleResetSales = () => {
        setSalesAlerts(salesData.recommendations)
        triggerToast("Sales recommendations reset to defaults")
    }

    const handleResetRetention = () => {
        setRetentionInsights(INITIAL_RETENTION_INSIGHTS)
        triggerToast("Retention radar reset to defaults")
    }

    const handleResetStaffing = () => {
        setStaffingRecs(INITIAL_STAFFING_RECS)
        triggerToast("Staffing recommendations reset to defaults")
    }

    const handleResetFestivals = () => {
        setFestivalCount(3)
        triggerToast("Festival prep reset to defaults")
    }

    // INSTANT GENERATE ALL AI INSIGHTS
    const handleGenerateMoreAll = () => {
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
        const nextPricing = {
            id: `price-gen-${Date.now()}`,
            ...MORE_PRICING_POOL[poolIndex % MORE_PRICING_POOL.length],
        }
        const nextRetention = {
            id: `ret-gen-${Date.now()}`,
            ...MORE_RETENTION_POOL[poolIndex % MORE_RETENTION_POOL.length],
        }

        setPoolIndex((prev) => prev + 1)

        setMenuSuggestions((prev) => [nextMenu, ...prev])
        setSlowItemInsights((prev) => [nextSlow, ...prev])
        setHourInsights((prev) => [nextHour, ...prev])
        setSalesAlerts((prev) => [nextAlert, ...prev])
        setPricingInsights((prev) => [nextPricing, ...prev])
        setRetentionInsights((prev) => [nextRetention, ...prev])
        setStaffingRecs((prev) => [
            { title: nextStaff.title, message: nextStaff.message },
            ...prev,
        ])

        triggerToast("✨ Generated new AI insights across all categories")
    }

    // INSTANT GENERATE MORE MENU SUGGESTIONS ONLY
    const handleGenerateMoreMenu = () => {
        setSuggestionSearch("")
        setSuggestionDifficulty("All")

        const nextMenu = {
            id: `menu-gen-${Date.now()}`,
            ...MORE_MENU_POOL[(poolIndex + 1) % MORE_MENU_POOL.length],
        }
        setPoolIndex((prev) => prev + 1)
        setMenuSuggestions((prev) => [nextMenu, ...prev])

        triggerToast(`✨ Added menu idea: ${nextMenu.idea}`)
    }

    // INSTANT GENERATE MORE SLOW ITEM INSIGHTS ONLY
    const handleGenerateMoreSlow = () => {
        const nextSlow = {
            id: `slow-gen-${Date.now()}`,
            ...MORE_SLOW_POOL[(poolIndex + 2) % MORE_SLOW_POOL.length],
        }
        setPoolIndex((prev) => prev + 1)
        setSlowItemInsights((prev) => [nextSlow, ...prev])

        triggerToast(`✨ Added slow fix: ${nextSlow.item}`)
    }

    // PER-SECTION GENERATE HANDLERS
    const handleGenerateMoreHour = () => {
        const nextHour = {
            id: `hour-gen-${Date.now()}`,
            ...MORE_HOUR_POOL[poolIndex % MORE_HOUR_POOL.length],
        }
        setPoolIndex((prev) => prev + 1)
        setHourInsights((prev) => [nextHour, ...prev])
        triggerToast(`✨ Added hour insight: ${nextHour.time} ${nextHour.label}`)
    }

    const handleGenerateMorePricing = () => {
        const nextPricing = {
            id: `price-gen-${Date.now()}`,
            ...MORE_PRICING_POOL[poolIndex % MORE_PRICING_POOL.length],
        }
        setPoolIndex((prev) => prev + 1)
        setPricingInsights((prev) => [nextPricing, ...prev])
        triggerToast(`✨ Added pricing opportunity: ${nextPricing.item}`)
    }

    const handleGenerateMoreSales = () => {
        const nextAlert = MORE_SALES_ALERTS[poolIndex % MORE_SALES_ALERTS.length]
        setPoolIndex((prev) => prev + 1)
        setSalesAlerts((prev) => [nextAlert, ...prev])
        triggerToast("✨ Added a new sales recommendation")
    }

    const handleGenerateMoreRetention = () => {
        const nextRetention = {
            id: `ret-gen-${Date.now()}`,
            ...MORE_RETENTION_POOL[poolIndex % MORE_RETENTION_POOL.length],
        }
        setPoolIndex((prev) => prev + 1)
        setRetentionInsights((prev) => [nextRetention, ...prev])
        triggerToast(`✨ Added retention insight: ${nextRetention.name}`)
    }

    const handleGenerateMoreStaffing = () => {
        const nextStaff = MORE_STAFFING_RECS[poolIndex % MORE_STAFFING_RECS.length]
        setPoolIndex((prev) => prev + 1)
        setStaffingRecs((prev) => [{ title: nextStaff.title, message: nextStaff.message }, ...prev])
        triggerToast(`✨ Added staffing recommendation: ${nextStaff.title}`)
    }

    const handleShowMoreFestivals = () => {
        setFestivalCount((prev) => Math.min(prev + 3, allUpcomingFestivals.length))
        triggerToast("✨ Showing more upcoming festivals")
    }

    // INDIVIDUAL CARD DISMISS HANDLERS
    const handleRemoveMenuCard = (id: string, idea: string) => {
        setMenuSuggestions((prev) => prev.filter((s) => s.id !== id && s.idea !== idea))
    }

    const handleRemoveSlowCard = (id: string, item: string) => {
        setSlowItemInsights((prev) => prev.filter((s) => s.id !== id && s.item !== item))
    }

    const handleRemoveHourCard = (id: string, time: string) => {
        setHourInsights((prev) => prev.filter((h) => h.id !== id && h.time !== time))
    }

    const handleRemoveSalesAlert = (idx: number) => {
        setSalesAlerts((prev) => prev.filter((_, i) => i !== idx))
    }

    const handleRemoveStaffRec = (idx: number) => {
        setStaffingRecs((prev) => prev.filter((_, i) => i !== idx))
    }

    const handleRemovePricing = (id: string) => {
        setPricingInsights((prev) => prev.filter((p) => p.id !== id))
    }

    const handleRemoveRetention = (id: string) => {
        setRetentionInsights((prev) => prev.filter((r) => r.id !== id))
    }

    const isModified =
        menuSuggestions.length !== INITIAL_MENU_SUGGESTIONS.length ||
        slowItemInsights.length !== INITIAL_SLOW_ITEM_INSIGHTS.length ||
        hourInsights.length !== INITIAL_HOUR_INSIGHTS.length ||
        salesAlerts.length !== salesData.recommendations.length ||
        pricingInsights.length !== INITIAL_PRICING_INSIGHTS.length ||
        retentionInsights.length !== INITIAL_RETENTION_INSIGHTS.length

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
        <div className="space-y-8">
            {/* Minimalist Toast Banner */}
            {toastMessage && (
                <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-3 text-xs font-medium border border-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <Sparkles className="h-4 w-4 text-violet-400 shrink-0" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Clean Minimalist AI Banner */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-2xl text-white shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-700/50">
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs text-slate-300 font-semibold uppercase tracking-wider">AI Co-Pilot</span>
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                        Smart Revenue Insights
                    </h3>
                    <p className="text-xs text-slate-300 max-w-xl">
                        AI-generated recommendations for menu items, slow hours, pricing, and floor staffing.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-2">
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-base font-bold text-white">{totalInsights}</span>
                            <span className="text-[11px] text-slate-400 font-medium">active insights</span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-base font-bold text-emerald-400">Rs {weeklyUplift.toLocaleString("en-IN")}/wk</span>
                            <span className="text-[11px] text-slate-400 font-medium">est. menu uplift</span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-base font-bold text-amber-300">{shortlisted.length}</span>
                            <span className="text-[11px] text-slate-400 font-medium">shortlisted</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                    {isModified && (
                        <Button
                            onClick={handleResetAll}
                            variant="ghost"
                            className="text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-semibold px-3 py-2 h-9 flex items-center gap-1.5"
                            title="Reset to default items"
                        >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>Reset</span>
                        </Button>
                    )}

                    <Button
                        onClick={handleGenerateMoreAll}
                        className="bg-violet-600 hover:bg-violet-700 text-white font-semibold text-xs px-4 py-2 h-9 rounded-lg shadow-sm flex items-center gap-2 transition-colors"
                    >
                        <Wand2 className="h-3.5 w-3.5" />
                        <span>Generate More Insights</span>
                    </Button>
                </div>
            </div>

            {/* ── AI Menu Suggestions ── */}
            <section>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
                            <Sparkles className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">AI Menu Suggestions</h3>
                            <p className="text-xs text-slate-500">Smart recipes derived from best-sellers</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <Input
                                placeholder="Search menu ideas..."
                                className="pl-8 pr-7 h-8 w-[200px] text-xs bg-white border-slate-200 focus-visible:ring-violet-500"
                                value={suggestionSearch}
                                onChange={(e) => setSuggestionSearch(e.target.value)}
                            />
                            {suggestionSearch && (
                                <button
                                    type="button"
                                    onClick={() => setSuggestionSearch("")}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                        </div>

                        <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                            {["All", "Easy", "Medium", "Hard"].map((d) => (
                                <button
                                    key={d}
                                    onClick={() => setSuggestionDifficulty(d as "All" | "Easy" | "Medium" | "Hard")}
                                    className={"px-2.5 py-1 text-[11px] font-medium rounded-md transition-all " + (suggestionDifficulty === d ? "bg-white text-violet-700 shadow-2xs font-semibold" : "text-slate-500 hover:text-slate-700")}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>

                        {menuSuggestions !== INITIAL_MENU_SUGGESTIONS && (
                            <Button
                                onClick={handleResetMenu}
                                variant="ghost"
                                className="h-8 text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                                title="Reset to default items"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                            </Button>
                        )}

                        <Button
                            onClick={handleGenerateMoreMenu}
                            variant="outline"
                            className="h-8 border-violet-200 text-violet-700 hover:bg-violet-50 text-xs font-semibold flex items-center gap-1.5"
                        >
                            <Wand2 className="h-3.5 w-3.5" />
                            <span>Generate More</span>
                        </Button>
                    </div>
                </div>

                {filteredSuggestions.length === 0 ? (
                    <div className="text-center py-10 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
                        <p className="text-xs text-slate-500 font-medium">No ideas match search.</p>
                        <button
                            type="button"
                            onClick={() => { setSuggestionSearch(""); setSuggestionDifficulty("All") }}
                            className="mt-2 text-xs font-semibold text-violet-600 hover:text-violet-800"
                        >
                            Clear search
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredSuggestions.map((suggestion) => {
                            const isShortlisted = shortlisted.includes(suggestion.idea)
                            return (
                            <Card key={suggestion.id || suggestion.idea} className={"group relative bg-white shadow-2xs hover:shadow-md transition-all " +
                                (isShortlisted ? "border-amber-300 ring-2 ring-amber-200/60" : "border-slate-200")}>
                                {/* Shortlist + Dismiss */}
                                <button
                                    onClick={() => toggleShortlist(suggestion.idea)}
                                    title={isShortlisted ? "Remove from shortlist" : "Shortlist this idea"}
                                    className={"absolute top-2.5 right-9 z-10 p-1 rounded-md transition-colors " +
                                        (isShortlisted ? "text-amber-500 hover:text-amber-600" : "text-slate-300 hover:text-amber-500 hover:bg-slate-100")}
                                >
                                    <Star className={"w-3.5 h-3.5 " + (isShortlisted ? "fill-current" : "")} />
                                </button>
                                <button
                                    onClick={() => handleRemoveMenuCard(suggestion.id || "", suggestion.idea)}
                                    title="Remove item"
                                    className="absolute top-2.5 right-2.5 z-10 p-1 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>

                                <CardHeader className="pb-2 pt-4 px-4">
                                    <div className="flex items-start gap-3 pr-6">
                                        <div className="h-10 w-10 rounded-xl bg-violet-50 flex items-center justify-center text-xl shrink-0 border border-violet-100/50">
                                            {suggestion.emoji}
                                        </div>
                                        <div>
                                            <CardTitle className="text-sm font-bold text-slate-900 leading-snug group-hover:text-violet-700 transition-colors">
                                                {suggestion.idea}
                                            </CardTitle>
                                            <div className="flex items-center gap-1.5 mt-1">
                                                <Badge className="bg-emerald-100 text-emerald-800 border-none font-bold text-[10px] px-1.5 py-0">
                                                    {suggestion.estimatedRevenue}
                                                </Badge>
                                                <Badge variant="outline" className="text-slate-500 border-slate-200 text-[10px] px-1.5 py-0">
                                                    {suggestion.difficulty}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </CardHeader>

                                <CardContent className="space-y-3 px-4 pb-4 pt-1 text-xs">
                                    <p className="text-slate-600 leading-relaxed">{suggestion.reasoning}</p>

                                    {/* AI confidence meter */}
                                    <div className="space-y-1">
                                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            <span>AI confidence</span>
                                            <span className="text-violet-600">{suggestion.confidence}%</span>
                                        </div>
                                        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-linear-to-r from-violet-400 to-violet-600"
                                                style={{ width: suggestion.confidence + "%" }}
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100 space-y-1">
                                        <div className="flex items-center gap-1.5 font-bold text-[10px] text-slate-500 uppercase tracking-wider">
                                            <ChefHat className="h-3 w-3 text-violet-500" />
                                            <span>Ingredients</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                            {suggestion.ingredients.map((ing) => (
                                                <span key={ing} className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-[11px] text-slate-600">
                                                    {ing}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            )
                        })}
                    </div>
                )}
            </section>

            {/* ── Slow Item Insights ── */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                            <AlertTriangle className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">Slow Item Insights</h3>
                            <p className="text-xs text-slate-500">Fixes for underperforming items</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {slowItemInsights !== INITIAL_SLOW_ITEM_INSIGHTS && (
                            <Button
                                onClick={handleResetSlow}
                                variant="ghost"
                                className="h-8 text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                                title="Reset to default items"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                            </Button>
                        )}

                        <Button
                            onClick={handleGenerateMoreSlow}
                            variant="outline"
                            className="h-8 border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1.5"
                        >
                            <RefreshCw className="h-3.5 w-3.5" />
                            <span>Generate More</span>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {slowItemInsights.map((insight) => (
                        <div key={insight.id || insight.item} className="group relative bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md transition-all">
                            <button
                                onClick={() => handleRemoveSlowCard(insight.id || "", insight.item)}
                                title="Remove item"
                                className="absolute top-2.5 right-2.5 p-1 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-start gap-3 mb-2.5 pr-6">
                                <div className="text-2xl">{insight.emoji}</div>
                                <div>
                                    <div className="font-bold text-slate-900 text-xs">{insight.item}</div>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <Badge className="bg-red-100 text-red-700 border-none text-[10px] px-1.5 py-0 font-bold">{insight.change}</Badge>
                                        <span className="text-[10px] text-slate-400 font-medium">{insight.sales}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed mb-3">{insight.summary}</p>

                            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs text-slate-700 flex items-start gap-2">
                                <Lightbulb className="h-3.5 w-3.5 text-amber-500 mt-0.5 shrink-0" />
                                <span>{insight.action}</span>
                            </div>

                            <button
                                onClick={() => triggerToast(`✅ Added to plan: ${insight.actionLabel}`)}
                                className={"mt-3 w-full flex items-center justify-center gap-1.5 rounded-lg py-2 text-[11px] font-bold transition-colors " +
                                    (insight.actionColor === "amber" ? "bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200"
                                        : insight.actionColor === "blue" ? "bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200"
                                        : insight.actionColor === "violet" ? "bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-200"
                                        : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200")}
                            >
                                {insight.actionLabel} <ArrowRight className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Pricing Opportunities ── */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                            <BadgePercent className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">Pricing Opportunities</h3>
                            <p className="text-xs text-slate-500">Price moves suggested from demand sensitivity</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {pricingInsights !== INITIAL_PRICING_INSIGHTS && (
                            <Button
                                onClick={handleResetPricing}
                                variant="ghost"
                                className="h-8 text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                                title="Reset to default items"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                            </Button>
                        )}

                        <Button
                            onClick={handleGenerateMorePricing}
                            variant="outline"
                            className="h-8 border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold flex items-center gap-1.5"
                        >
                            <Wand2 className="h-3.5 w-3.5" />
                            <span>Generate More</span>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {pricingInsights.map((p) => (
                        <div key={p.id} className="group relative bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md transition-all">
                            <button
                                onClick={() => handleRemovePricing(p.id)}
                                title="Remove item"
                                className="absolute top-2.5 right-2.5 p-1 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-start gap-3 mb-3 pr-6">
                                <div className="text-2xl">{p.emoji}</div>
                                <div>
                                    <div className="font-bold text-slate-900 text-xs">{p.item}</div>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="font-mono text-xs text-slate-400 line-through">Rs {p.current}</span>
                                        {p.direction === "raise"
                                            ? <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" />
                                            : <ArrowDownRight className="h-3.5 w-3.5 text-blue-600" />}
                                        <span className={"font-mono text-sm font-bold " + (p.direction === "raise" ? "text-emerald-700" : "text-blue-700")}>
                                            Rs {p.suggested}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed mb-3">{p.note}</p>

                            <div className="flex items-center justify-between gap-2">
                                <Badge className="bg-emerald-100 text-emerald-800 border-none font-bold text-[10px] px-1.5 py-0">
                                    {p.impact}
                                </Badge>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                    {p.confidence}% confident
                                </span>
                            </div>

                            <button
                                onClick={() => triggerToast(`💰 Price update queued: ${p.item} → Rs ${p.suggested}`)}
                                className="mt-3 w-full flex items-center justify-center gap-1.5 rounded-lg py-2 text-[11px] font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                            >
                                Apply new price <ArrowRight className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Hour-by-Hour Playbook ── */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-slate-800 text-white flex items-center justify-center font-bold">
                            <Clock className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">Hour-by-Hour Playbook</h3>
                            <p className="text-xs text-slate-500">Optimising peak and off-peak hours</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {hourInsights !== INITIAL_HOUR_INSIGHTS && (
                            <Button
                                onClick={handleResetHour}
                                variant="ghost"
                                className="h-8 text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                                title="Reset to default items"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                            </Button>
                        )}

                        <Button
                            onClick={handleGenerateMoreHour}
                            variant="outline"
                            className="h-8 border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                        >
                            <Wand2 className="h-3.5 w-3.5" />
                            <span>Generate More</span>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {hourInsights.map((hour) => (
                        <div key={hour.id || hour.time} className="group relative bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md transition-all">
                            <button
                                onClick={() => handleRemoveHourCard(hour.id || "", hour.time)}
                                title="Remove item"
                                className="absolute top-2.5 right-2.5 p-1 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-center justify-between mb-3 pr-6">
                                <div className="flex items-center gap-2">
                                    <div className={"px-2.5 py-1 rounded-lg font-black text-sm " + (hour.color === "rose" ? "bg-rose-100 text-rose-700" : hour.color === "amber" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700")}>
                                        {hour.time}
                                    </div>
                                    <div className="font-bold text-slate-900 text-xs">{hour.label}</div>
                                </div>
                            </div>

                            {/* Occupancy fill meter */}
                            <div className="mb-3 space-y-1">
                                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    <span>Floor occupancy</span>
                                    <span className={hour.color === "rose" ? "text-rose-600" : hour.color === "amber" ? "text-amber-600" : "text-emerald-600"}>
                                        {hour.fill} full
                                    </span>
                                </div>
                                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                    <div
                                        className={"h-full rounded-full " + (hour.color === "rose" ? "bg-rose-400" : hour.color === "amber" ? "bg-amber-400" : "bg-emerald-500")}
                                        style={{ width: hour.fill }}
                                    />
                                </div>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed mb-2.5">{hour.summary}</p>
                            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs text-slate-700 flex items-start gap-2">
                                <Coffee className="h-3.5 w-3.5 text-slate-500 mt-0.5 shrink-0" />
                                <span>{hour.action}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Upcoming Festival Prep ── */}
            {upcomingFestivals.length > 0 && (
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                                <CalendarDays className="h-4 w-4" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-slate-900">Upcoming Festival Prep</h3>
                                <p className="text-xs text-slate-500">Next occasions from the BS calendar, with prep guidance</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            {festivalCount !== 3 && (
                                <Button
                                    onClick={handleResetFestivals}
                                    variant="ghost"
                                    className="h-8 text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                                    title="Reset to default items"
                                >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                    <span>Reset</span>
                                </Button>
                            )}

                            {festivalCount < allUpcomingFestivals.length && (
                                <Button
                                    onClick={handleShowMoreFestivals}
                                    variant="outline"
                                    className="h-8 border-amber-200 text-amber-800 hover:bg-amber-50 text-xs font-semibold flex items-center gap-1.5"
                                >
                                    <CalendarDays className="h-3.5 w-3.5" />
                                    <span>Show More Festivals</span>
                                </Button>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {upcomingFestivals.map((f) => (
                            <div key={f.occ.id} className="relative bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md transition-all flex flex-col">
                                <div className="flex items-start justify-between gap-3 mb-2.5">
                                    <div className="flex items-center gap-2.5">
                                        <div className="text-2xl">{f.occ.emoji}</div>
                                        <div>
                                            <div className="font-bold text-slate-900 text-sm">{f.occ.name}</div>
                                            <div className="text-[11px] text-slate-500 mt-0.5">
                                                {f.startDate}{f.endDate !== f.startDate ? ` → ${f.endDate}` : ""}
                                            </div>
                                            {formatAdToBs(f.startDate) && (
                                                <div className="text-[11px] text-emerald-700 font-medium">{formatAdToBs(f.startDate)}</div>
                                            )}
                                        </div>
                                    </div>
                                    <Badge className={"border-none font-bold text-[10px] px-2 py-0.5 shrink-0 " +
                                        (f.daysUntil <= 14 ? "bg-rose-100 text-rose-700" : f.daysUntil <= 45 ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600")}>
                                        {f.daysUntil === 0 ? "Today!" : `in ${f.daysUntil} days`}
                                    </Badge>
                                </div>

                                <p className="text-xs text-slate-600 leading-relaxed flex-1">
                                    {FESTIVAL_PREP_TIPS[f.occ.id] ?? FESTIVAL_PREP_DEFAULT}
                                </p>

                                <Link
                                    href="/offers/create"
                                    className="mt-3 w-full flex items-center justify-center gap-1.5 rounded-lg py-2 text-[11px] font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 transition-colors"
                                >
                                    Plan a {f.occ.name} offer <ArrowRight className="h-3 w-3" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* ── Sales Alerts ── */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                            <TrendingUp className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">Sales Recommendations</h3>
                            <p className="text-xs text-slate-500">Automated performance alerts</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {salesAlerts !== salesData.recommendations && (
                            <Button
                                onClick={handleResetSales}
                                variant="ghost"
                                className="h-8 text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                                title="Reset to default items"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                            </Button>
                        )}

                        <Button
                            onClick={handleGenerateMoreSales}
                            variant="outline"
                            className="h-8 border-blue-200 text-blue-700 hover:bg-blue-50 text-xs font-semibold flex items-center gap-1.5"
                        >
                            <Wand2 className="h-3.5 w-3.5" />
                            <span>Generate More</span>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-2.5">
                    {salesAlerts.map((rec, i) => (
                        <div key={i} className="group relative flex items-start justify-between gap-3 p-3 rounded-lg border bg-white border-slate-200">
                            <div className="flex items-start gap-2.5">
                                {rec.type === "warning"
                                    ? <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                    : rec.type === "success"
                                        ? <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                        : <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />}
                                <p className="text-xs text-slate-700 leading-relaxed">{rec.message}</p>
                            </div>

                            <button
                                onClick={() => handleRemoveSalesAlert(i)}
                                title="Remove alert"
                                className="text-slate-300 hover:text-slate-600 p-0.5 rounded transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Customer Retention Radar ── */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-pink-100 text-pink-700 flex items-center justify-center font-bold">
                            <HeartHandshake className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">Customer Retention Radar</h3>
                            <p className="text-xs text-slate-500">Regulars going quiet, and how to win them back</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {retentionInsights !== INITIAL_RETENTION_INSIGHTS && (
                            <Button
                                onClick={handleResetRetention}
                                variant="ghost"
                                className="h-8 text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                                title="Reset to default items"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                            </Button>
                        )}

                        <Button
                            onClick={handleGenerateMoreRetention}
                            variant="outline"
                            className="h-8 border-pink-200 text-pink-700 hover:bg-pink-50 text-xs font-semibold flex items-center gap-1.5"
                        >
                            <Wand2 className="h-3.5 w-3.5" />
                            <span>Generate More</span>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {retentionInsights.map((r) => (
                        <div key={r.id} className="group relative bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md transition-all flex flex-col">
                            <button
                                onClick={() => handleRemoveRetention(r.id)}
                                title="Remove item"
                                className="absolute top-2.5 right-2.5 p-1 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-start gap-3 mb-2.5 pr-6">
                                <div className={"h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 " +
                                    (r.risk === "high" ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800")}>
                                    {r.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900 text-xs">{r.name}</div>
                                    <div className="text-[10px] text-slate-400 font-medium mt-0.5">{r.tag}</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                <Badge className={"border-none font-bold text-[10px] px-1.5 py-0 " +
                                    (r.risk === "high" ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800")}>
                                    {r.risk === "high" ? "At risk" : "Cooling off"}
                                </Badge>
                                <span className="text-[10px] text-slate-400 font-medium">Last visit {r.lastVisit}</span>
                                <span className="text-[10px] text-slate-400 font-medium">· {r.avgSpend}</span>
                            </div>

                            <p className="text-[11px] text-slate-500 mb-2">
                                Usually orders: <span className="font-semibold text-slate-700">{r.usual}</span>
                            </p>

                            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs text-slate-700 flex items-start gap-2 flex-1">
                                <Lightbulb className="h-3.5 w-3.5 text-amber-500 mt-0.5 shrink-0" />
                                <span>{r.suggestion}</span>
                            </div>

                            <button
                                onClick={() => triggerToast(`💌 Win-back offer sent to ${r.name}`)}
                                className="mt-3 w-full flex items-center justify-center gap-1.5 rounded-lg py-2 text-[11px] font-bold bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-200 transition-colors"
                            >
                                <Send className="h-3 w-3" /> Send win-back offer
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Staffing Recommendations ── */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                            <Users2 className="h-4 w-4" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-slate-900">Staffing Recommendations</h3>
                            <p className="text-xs text-slate-500">Floor coverage guidance</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {staffingRecs !== INITIAL_STAFFING_RECS && (
                            <Button
                                onClick={handleResetStaffing}
                                variant="ghost"
                                className="h-8 text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                                title="Reset to default items"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                            </Button>
                        )}

                        <Button
                            onClick={handleGenerateMoreStaffing}
                            variant="outline"
                            className="h-8 border-amber-200 text-amber-800 hover:bg-amber-50 text-xs font-semibold flex items-center gap-1.5"
                        >
                            <Wand2 className="h-3.5 w-3.5" />
                            <span>Generate More</span>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {staffingRecs.map((item, idx) => (
                        <div key={idx} className="group relative p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs pr-7">
                            <button
                                onClick={() => handleRemoveStaffRec(idx)}
                                title="Remove item"
                                className="absolute top-2.5 right-2.5 text-slate-300 hover:text-slate-600 p-0.5 rounded transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                            <p className="text-xs text-slate-700 leading-relaxed">
                                <strong className="text-slate-900">{item.title}:</strong> {item.message}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
