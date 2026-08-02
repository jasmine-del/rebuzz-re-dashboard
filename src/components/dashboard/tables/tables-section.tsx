"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { floorPlanData, tableAISuggestions, tableOrders, menuItems, OrderItem, RestaurantTable, TableStatus, TableZone } from "@/lib/tables-data"
import {
    Users, Clock, DollarSign, Bell, Sparkles, PlusCircle, LayoutGrid, Map,
    Grid2x2, Utensils, ArrowRight, TrendingUp, DoorOpen, CircleUserRound, Receipt,
    Armchair, MoreVertical, Search, Plus, List, Minus, Trash2, CheckCircle2,
    ChevronLeft, ChevronDown, UserPlus, Pencil, StickyNote, Banknote, QrCode, Split
} from "lucide-react"

// Live kitchen state styling for order line items
const ITEM_STATE: Record<string, { label: string; cls: string }> = {
    served:    { label: "Served",    cls: "bg-emerald-100 text-emerald-700" },
    preparing: { label: "Preparing", cls: "bg-amber-100 text-amber-700" },
    new:       { label: "New",       cls: "bg-blue-100 text-blue-700" },
}

// ─── Status theming (dark floor canvas) ──────────────────────────────────────
const STATUS: Record<string, { dot: string; ring: string; glow: string; text: string; label: string }> = {
    "Available":      { dot: "bg-emerald-400", ring: "ring-emerald-400/70", glow: "shadow-emerald-500/25", text: "text-emerald-300", label: "Open" },
    "Occupied":       { dot: "bg-blue-400",    ring: "ring-blue-400/70",    glow: "shadow-blue-500/25",    text: "text-blue-300",    label: "Seated" },
    "Reserved":       { dot: "bg-amber-400",   ring: "ring-amber-400/70",   glow: "shadow-amber-500/25",   text: "text-amber-300",   label: "Reserved" },
    "Needs Cleaning": { dot: "bg-rose-400",    ring: "ring-rose-400/70",    glow: "shadow-rose-500/25",    text: "text-rose-300",    label: "Cleaning" },
}

// Light-context helpers (grid view + detail cards)
const getStatusSolid = (status: string) => {
    switch (status) {
        case "Available":      return "bg-emerald-500"
        case "Occupied":       return "bg-blue-500"
        case "Reserved":       return "bg-amber-500"
        case "Needs Cleaning": return "bg-rose-500"
        default:               return "bg-slate-500"
    }
}
const getPriorityColor = (priority: string) => {
    if (priority === "high")   return "bg-rose-500"
    if (priority === "medium") return "bg-amber-500"
    return "bg-emerald-500"
}

const formatMinutes = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`)

const getChipSize = (t: RestaurantTable) => {
    if (t.shape === "circle")    return t.capacity >= 8 ? "w-24 h-24 rounded-full" : "w-[4.5rem] h-[4.5rem] rounded-full"
    if (t.shape === "rectangle") return "w-28 h-[4.5rem] rounded-2xl"
    return "w-[4.25rem] h-[4.25rem] rounded-2xl"
}

// ─── Live tick: minutes elapsed since mount + a live clock ────────────────────
function useLiveTick() {
    const [now, setNow] = useState<Date | null>(null)
    const [elapsedMin, setElapsedMin] = useState(0)

    useEffect(() => {
        setNow(new Date())
        const start = Date.now()
        const clock = setInterval(() => setNow(new Date()), 1000)
        const tick = setInterval(() => setElapsedMin(Math.floor((Date.now() - start) / 60000)), 5000)
        return () => { clearInterval(clock); clearInterval(tick) }
    }, [])

    return { now, elapsedMin }
}

// ─── Seat dots (fills = current covers) ───────────────────────────────────────
function SeatDots({ capacity, seated }: { capacity: number; seated?: number }) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-[3px] max-w-[3.5rem]">
            {Array.from({ length: capacity }).map((_, i) => (
                <span key={i} className={"h-1.5 w-1.5 rounded-full " + (i < (seated ?? 0) ? "bg-white" : "bg-white/25")} />
            ))}
        </div>
    )
}

type Metric = "status" | "covers" | "total" | "time"

// ─── Floor Plan View ──────────────────────────────────────────────────────────
function FloorPlanView({ allTables, orders }: { allTables: RestaurantTable[]; orders: Record<string, OrderItem[]> }) {
    const [selected, setSelected] = useState<RestaurantTable | null>(null)
    const [zone, setZone] = useState<TableZone>("Indoor")
    const [metric, setMetric] = useState<Metric>("status")
    const { now, elapsedMin } = useLiveTick()

    const tables = useMemo(() => allTables.filter(t => t.zone === zone), [zone, allTables])
    const zoneCounts = useMemo(() => ({
        Indoor: allTables.filter(t => t.zone === "Indoor").length,
        Outdoor: allTables.filter(t => t.zone === "Outdoor").length,
    }), [allTables])

    // Live-derived KPIs for the visible zone
    const kpis = useMemo(() => {
        const occupied = tables.filter(t => t.status === "Occupied")
        const covers = occupied.reduce((s, t) => s + (t.seated ?? 0), 0)
        const revenue = tables.reduce((s, t) => s + t.currentBill, 0)
        const open = tables.filter(t => t.status === "Available").length
        const occPct = tables.length ? Math.round((occupied.length / tables.length) * 100) : 0
        return { covers, revenue, open, occPct, occupiedCount: occupied.length, total: tables.length }
    }, [tables])

    const liveMinutes = (t: RestaurantTable) =>
        t.status === "Occupied" && t.seatedMinutes != null ? t.seatedMinutes + elapsedMin : null

    const metricButtons: { key: Metric; label: string; icon: typeof Users }[] = [
        { key: "status", label: "Status", icon: Grid2x2 },
        { key: "covers", label: "Covers", icon: Users },
        { key: "total",  label: "Total",  icon: DollarSign },
        { key: "time",   label: "Time",   icon: Clock },
    ]

    const renderMetric = (t: RestaurantTable) => {
        const s = STATUS[t.status]
        if (metric === "covers")
            return <span className="text-white font-bold text-sm leading-none flex items-center gap-1"><Users className="h-3 w-3 opacity-70" />{t.seated ?? 0}</span>
        if (metric === "total")
            return <span className="text-white font-bold text-sm leading-none">{t.currentBill > 0 ? `$${t.currentBill.toFixed(0)}` : <span className="text-white/30">—</span>}</span>
        if (metric === "time") {
            const lm = liveMinutes(t)
            return <span className="text-white font-bold text-xs leading-none">{lm != null ? formatMinutes(lm) : <span className="text-white/30">—</span>}</span>
        }
        // status → seat dots + tiny label
        return (
            <div className="flex flex-col items-center gap-1">
                <SeatDots capacity={t.capacity} seated={t.seated} />
                <span className={"text-[8px] font-bold uppercase tracking-wider " + s.text}>{s.label}</span>
            </div>
        )
    }

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">

                {/* Live KPI bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
                        <div className="text-xs font-medium text-slate-500">Occupancy</div>
                        <div className="text-2xl font-bold text-slate-900">{kpis.occPct}%</div>
                        <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" style={{ width: kpis.occPct + "%" }} />
                        </div>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
                        <div className="text-xs font-medium text-slate-500">Covers Seated</div>
                        <div className="text-2xl font-bold text-slate-900 flex items-center gap-1.5"><Users className="h-4 w-4 text-blue-500" />{kpis.covers}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{kpis.occupiedCount} of {kpis.total} tables</div>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
                        <div className="text-xs font-medium text-slate-500">Open Tables</div>
                        <div className="text-2xl font-bold text-slate-900 flex items-center gap-1.5"><DoorOpen className="h-4 w-4 text-emerald-500" />{kpis.open}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">Ready to seat now</div>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
                        <div className="text-xs font-medium text-slate-500">Live Sales</div>
                        <div className="text-2xl font-bold text-emerald-600 flex items-center gap-1"><TrendingUp className="h-4 w-4" />${kpis.revenue.toFixed(0)}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">Open checks on floor</div>
                    </div>
                </div>

                <Card className="shadow-sm border-slate-200 overflow-hidden">
                    <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
                        <div className="flex flex-wrap justify-between items-center gap-4">
                            <div>
                                <CardTitle className="text-xl font-bold flex items-center gap-2">
                                    Live Floor Plan
                                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5">
                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                                        </span>
                                        LIVE
                                    </span>
                                </CardTitle>
                                <CardDescription className="mt-1">
                                    Real-time seating · {now ? `updated ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}` : "syncing…"}
                                </CardDescription>
                            </div>
                            <div className="flex gap-3 flex-wrap">
                                {Object.entries(STATUS).map(([k, v]) => (
                                    <div key={k} className="flex items-center gap-1.5">
                                        <div className={"w-3 h-3 rounded-full " + v.dot} />
                                        <span className="text-xs text-slate-500 font-medium">{k}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Zone tabs */}
                        <div className="flex items-center gap-1 mt-4 p-1 bg-slate-200/50 border border-slate-200 rounded-xl w-fit">
                            {(["Indoor", "Outdoor"] as TableZone[]).map(z => (
                                <button
                                    key={z}
                                    onClick={() => { setZone(z); setSelected(null) }}
                                    className={"flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all " +
                                        (zone === z ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                                >
                                    {z}
                                    <span className={"text-[10px] font-bold px-1.5 py-0.5 rounded-full " + (zone === z ? "bg-slate-100 text-slate-600" : "bg-slate-300/50 text-slate-500")}>
                                        {zoneCounts[z]}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </CardHeader>

                    <CardContent className="p-4 sm:p-6">
                        {/* ── The floor canvas ── */}
                        <div
                            className="relative w-full h-[600px] rounded-3xl overflow-hidden border-4 border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 shadow-inner"
                        >
                            {/* Tile texture */}
                            <div
                                className="absolute inset-0 opacity-[0.5] pointer-events-none"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
                                    backgroundSize: "38px 38px",
                                }}
                            />
                            {/* Soft ambient glow */}
                            <div className="absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
                            <div className="absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

                            {/* Doorways (gaps in the wall) */}
                            <div className="absolute top-[-4px] left-1/2 -translate-x-1/2 w-24 h-2 bg-slate-900 rounded-full" />
                            <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-28 h-2 bg-slate-900 rounded-full" />
                            <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 h-20 w-2 bg-slate-900 rounded-full" />
                            <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 h-20 w-2 bg-slate-900 rounded-full" />

                            {/* Zone labels */}
                            <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                                <Utensils className="h-3 w-3" /> Kitchen Pass
                            </div>
                            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                                <DoorOpen className="h-3 w-3" /> Entrance
                            </div>

                            {/* Plants */}
                            {[{ x: 32, y: 33 }, { x: 62, y: 40 }, { x: 24, y: 58 }, { x: 66, y: 62 }, { x: 54, y: 24 }].map((p, i) => (
                                <span key={i} className="absolute text-lg opacity-30 pointer-events-none select-none" style={{ left: p.x + "%", top: p.y + "%" }}>🌿</span>
                            ))}

                            {/* Tables */}
                            {tables.map(t => {
                                const s = STATUS[t.status]
                                const isSel = selected?.id === t.id
                                return (
                                    <button
                                        key={t.id}
                                        onClick={() => setSelected(t)}
                                        style={{ left: t.position.x + "%", top: t.position.y + "%", transform: "translate(-50%, -50%)" }}
                                        className={"absolute z-10 group flex flex-col items-center justify-center gap-1 " +
                                            "bg-slate-800/80 backdrop-blur border border-white/10 shadow-lg transition-all duration-300 hover:scale-[1.07] " +
                                            "ring-1 " + s.ring + " " + s.glow + " " + getChipSize(t) + " " +
                                            (isSel ? "ring-2 ring-white scale-[1.07] shadow-xl" : "")}
                                    >
                                        {/* Attention pulse */}
                                        {t.attention && (
                                            <span className="absolute inset-0 rounded-[inherit] ring-2 ring-amber-400/70 animate-pulse pointer-events-none" />
                                        )}

                                        {/* Corner badge */}
                                        {t.attention ? (
                                            <span className="absolute -top-1.5 -right-1.5 z-20 h-5 w-5 rounded-full bg-amber-400 text-amber-950 text-[10px] font-black flex items-center justify-center shadow ring-2 ring-slate-900">A</span>
                                        ) : t.status === "Occupied" ? (
                                            <span className="absolute -top-1.5 -right-1.5 z-20 h-5 min-w-5 px-1 rounded-full bg-emerald-500 text-white text-[9px] font-bold flex items-center justify-center gap-0.5 shadow ring-2 ring-slate-900">
                                                <CircleUserRound className="h-2.5 w-2.5" />{t.seated ?? 0}
                                            </span>
                                        ) : null}

                                        <span className="text-white font-bold text-sm leading-none">{t.name}</span>
                                        {renderMetric(t)}
                                    </button>
                                )
                            })}
                        </div>

                        {/* ── Metric toolbar (like a POS bottom bar) ── */}
                        <div className="mt-4 flex items-center justify-center">
                            <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-2xl shadow-lg">
                                {metricButtons.map(({ key, label, icon: Icon }) => (
                                    <button
                                        key={key}
                                        onClick={() => setMetric(key)}
                                        className={"flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold transition-all " +
                                            (metric === key ? "bg-white text-slate-900 shadow" : "text-slate-400 hover:text-white")}
                                    >
                                        <Icon className="h-4 w-4" />
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Selected table detail */}
                {selected && <TableDetail table={selected} order={orders[selected.id] ?? []} liveMinutes={liveMinutes(selected)} />}
            </div>

            {/* AI sidebar */}
            <AISidebar selectedTableId={selected?.id} />
        </div>
    )
}

// ─── Table detail card ────────────────────────────────────────────────────────
function TableDetail({ table, order, liveMinutes }: { table: RestaurantTable; order: OrderItem[]; liveMinutes: number | null }) {
    const orderTotal = order.reduce((s, it) => s + it.qty * it.price, 0)
    const itemCount = order.reduce((s, it) => s + it.qty, 0)
    const stats = [
        { label: "Current Bill", value: table.currentBill > 0 ? `$${table.currentBill.toFixed(2)}` : "—", icon: DollarSign, tint: "bg-emerald-50 text-emerald-600" },
        { label: "Time Seated",  value: liveMinutes != null ? formatMinutes(liveMinutes) : "—",           icon: Clock,      tint: "bg-indigo-50 text-indigo-600" },
        { label: "Covers",       value: `${table.seated ?? 0} / ${table.capacity}`,                       icon: Users,      tint: "bg-blue-50 text-blue-600" },
        { label: "Server",       value: table.waiter || "Unassigned",                                     icon: Sparkles,   tint: "bg-violet-50 text-violet-600" },
    ]
    return (
        <Card className="shadow-lg border-slate-200">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-3">
                    <div>
                        <CardTitle className="text-2xl font-bold text-slate-900">Table {table.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                            <span className="capitalize">{table.shape}</span> · {table.zone}
                            {table.course && <span className="text-slate-300">·</span>}
                            {table.course && <span className="font-semibold text-slate-600">{table.course}</span>}
                        </CardDescription>
                    </div>
                    <Badge className={getStatusSolid(table.status) + " text-white border-none px-3 py-1 text-sm shadow-none"}>
                        {table.status}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map(st => (
                        <div key={st.label} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3">
                            <div className={"p-2 rounded-lg " + st.tint}><st.icon className="w-5 h-5" /></div>
                            <div>
                                <div className="text-xs text-slate-500 font-medium">{st.label}</div>
                                <div className="text-base font-bold text-slate-900">{st.value}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Itemized order ── */}
                <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                            <Receipt className="h-4 w-4 text-slate-400" /> Order Details
                        </h4>
                        {order.length > 0 && <span className="text-xs text-slate-400 font-medium">{itemCount} items</span>}
                    </div>

                    {order.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-8 text-center">
                            <p className="text-sm text-slate-500 font-medium">No open order</p>
                            <p className="text-xs text-slate-400 mt-0.5">
                                {table.status === "Reserved" ? "Table is reserved — not seated yet." :
                                 table.status === "Needs Cleaning" ? "Table is being bussed." :
                                 "Table is available to seat."}
                            </p>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-slate-100 divide-y divide-slate-100 overflow-hidden">
                            {order.map((it, i) => (
                                <div key={i} className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span className="h-6 w-6 shrink-0 rounded-md bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center">{it.qty}×</span>
                                        <span className="text-sm font-medium text-slate-800 truncate">{it.name}</span>
                                        {it.state && (
                                            <span className={"shrink-0 text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded " + ITEM_STATE[it.state].cls}>
                                                {ITEM_STATE[it.state].label}
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-sm font-semibold text-slate-900 shrink-0">${(it.qty * it.price).toFixed(2)}</div>
                                </div>
                            ))}
                            <div className="flex items-center justify-between px-4 py-3 bg-slate-50">
                                <span className="text-sm font-bold text-slate-700">Total</span>
                                <span className="text-base font-bold text-emerald-600">${orderTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

// ─── Grid View (live POS replica) ─────────────────────────────────────────────
// Colors sampled from the live Rebuzz POS: brand green + occupied terracotta
const POS = {
    green:       "#689f38",
    greenText:   "#558b2f",
    greenBright: "#7cb342",
    greenLight:  "#f1f8e9",
    greenBorder: "#c5e1a5",
    occupied:    "#c0532f",
}

// POS shows only Free / Occupied; map the richer dashboard statuses onto that style
const posStatus = (status: string) => {
    switch (status) {
        case "Occupied":       return { label: "Occupied", color: POS.occupied, highlight: true }
        case "Reserved":       return { label: "Reserved", color: "#d97706",    highlight: false }
        case "Needs Cleaning": return { label: "Cleaning", color: "#64748b",    highlight: false }
        default:               return { label: "Free",     color: POS.green,    highlight: false }
    }
}

const rs = (n: number) => "Rs " + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// Seed data names are plain numbers ("1", "12"); custom tables can be named freely ("Cabin")
const displayName = (t: RestaurantTable) => (/^\d+$/.test(t.name) ? "Table " + t.name : t.name)

// POS-style open-ticket card (avatar · TOTAL · items · Update / Proceed to pay)
function PosTicketCard({ table, order, highlighted, liveMinutes, onUpdateItems, onPay }: {
    table: RestaurantTable
    order: OrderItem[]
    highlighted: boolean
    liveMinutes: number | null
    onUpdateItems: () => void
    onPay: () => void
}) {
    const total = order.reduce((s, it) => s + it.qty * it.price, 0)
    const itemCount = order.length
    const title = displayName(table)

    return (
        <div className={"flex flex-col rounded-2xl bg-white border shadow-sm overflow-hidden transition-all " +
            (highlighted ? "border-[#689f38] ring-2 ring-[#c5e1a5]" : "border-slate-200")}>
            {/* Header */}
            <div className="p-4 pb-3">
                <div className="flex items-start gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center font-bold text-base"
                        style={{ backgroundColor: POS.greenLight, color: POS.greenText }}>
                        {title.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="font-bold text-slate-900 text-base truncate">{title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                            {liveMinutes != null ? formatMinutes(liveMinutes) + " ago" : "just now"} · {itemCount} items
                        </p>
                    </div>
                    <div className="text-right shrink-0">
                        <p className="text-[10px] font-semibold tracking-wider text-slate-400">TOTAL</p>
                        <p className="font-bold text-lg leading-tight" style={{ color: POS.greenBright }}>{rs(total)}</p>
                    </div>
                </div>
                <div className="mt-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                        style={{ backgroundColor: POS.greenLight, borderColor: POS.greenBorder, color: POS.greenText }}>
                        <Armchair className="h-3.5 w-3.5" /> {title}
                    </span>
                </div>
            </div>

            {/* Items */}
            <div className="flex-1 border-t border-slate-100 px-4 py-3 space-y-3">
                {order.map((it, i) => (
                    <div key={i} className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                            <span className="mt-0.5 h-5 min-w-7 shrink-0 rounded bg-slate-100 text-slate-600 text-[11px] font-bold flex items-center justify-center px-1">
                                x{it.qty}
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-800 truncate">{it.name}</p>
                                <p className="text-xs text-slate-400 mt-0.5">{rs(it.price)} each</p>
                            </div>
                        </div>
                        <p className="text-sm font-semibold text-slate-900 shrink-0">{(it.qty * it.price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
                    </div>
                ))}
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 p-3 pt-2">
                <button
                    onClick={onUpdateItems}
                    className="rounded-lg border border-slate-200 bg-white py-2.5 text-sm font-semibold transition-colors hover:bg-slate-50"
                    style={{ color: POS.green }}>
                    Update Items
                </button>
                <button
                    onClick={onPay}
                    className="rounded-lg py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 flex items-center justify-center gap-1.5"
                    style={{ backgroundColor: POS.green }}>
                    Proceed to pay <ArrowRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    )
}

// ─── Add Table dialog (POS style) ─────────────────────────────────────────────
function AddTableDialog({ open, onOpenChange, onAdd }: {
    open: boolean
    onOpenChange: (open: boolean) => void
    onAdd: (name: string, seats: number, zone: TableZone) => void
}) {
    const [name, setName] = useState("")
    const [seats, setSeats] = useState("4")
    const [zone, setZone] = useState<TableZone>("Indoor")

    const submit = () => {
        const parsedSeats = Math.max(1, Math.min(20, parseInt(seats, 10) || 0))
        if (!name.trim() || !parseInt(seats, 10)) return
        onAdd(name.trim(), parsedSeats, zone)
        setName(""); setSeats("4"); setZone("Indoor")
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Add table</DialogTitle>
                    <DialogDescription>Create a new table. It will appear in the grid as Free.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                    <div className="space-y-1.5">
                        <Label htmlFor="table-name">Table name</Label>
                        <Input
                            id="table-name"
                            placeholder="e.g. Cabin, Outdoor 3"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && submit()}
                            autoFocus
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="table-seats">Seats</Label>
                        <Input
                            id="table-seats"
                            type="number"
                            min={1}
                            max={20}
                            value={seats}
                            onChange={e => setSeats(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && submit()}
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label>Zone</Label>
                        <div className="flex gap-2">
                            {(["Indoor", "Outdoor"] as TableZone[]).map(z => (
                                <button
                                    key={z}
                                    type="button"
                                    onClick={() => setZone(z)}
                                    className="flex-1 rounded-lg border py-2 text-sm font-semibold transition-colors"
                                    style={zone === z
                                        ? { backgroundColor: POS.greenLight, borderColor: POS.greenBorder, color: POS.greenText }
                                        : { borderColor: "#e2e8f0", color: "#64748b" }}
                                >
                                    {z}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50">
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={submit}
                        disabled={!name.trim() || !parseInt(seats, 10)}
                        className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-40 flex items-center justify-center gap-1.5"
                        style={{ backgroundColor: POS.green }}>
                        <Plus className="h-4 w-4" /> Add table
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

// ─── Update Items dialog ──────────────────────────────────────────────────────
function UpdateItemsDialog({ table, order, onOpenChange, onSave }: {
    table: RestaurantTable | null
    order: OrderItem[]
    onOpenChange: (open: boolean) => void
    onSave: (items: OrderItem[]) => void
}) {
    const [items, setItems] = useState<OrderItem[]>(order)
    const [addQuery, setAddQuery] = useState("")
    // re-seed the editable copy each time a ticket is opened
    useEffect(() => { setItems(order); setAddQuery("") }, [order, table?.id])

    const setQty = (i: number, delta: number) =>
        setItems(prev => prev.map((it, idx) => idx === i ? { ...it, qty: Math.max(0, it.qty + delta) } : it))
    const remove = (i: number) => setItems(prev => prev.filter((_, idx) => idx !== i))
    const total = items.reduce((s, it) => s + it.qty * it.price, 0)

    const addItem = (name: string, price: number) => {
        setItems(prev => {
            const i = prev.findIndex(it => it.name === name && it.price === price)
            if (i >= 0) return prev.map((it, idx) => idx === i ? { ...it, qty: it.qty + 1 } : it)
            return [...prev, { name, price, qty: 1, state: "new" }]
        })
        setAddQuery("")
    }

    const q = addQuery.trim().toLowerCase()
    const suggestions = (q ? menuItems.filter(m => m.name.toLowerCase().includes(q)) : menuItems).slice(0, q ? 6 : 5)

    return (
        <Dialog open={table != null} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Update items{table ? " · " + displayName(table) : ""}</DialogTitle>
                    <DialogDescription>Adjust quantities or remove items. Items at 0 are dropped from the ticket.</DialogDescription>
                </DialogHeader>
                <div className="space-y-2 py-1 max-h-[45vh] overflow-y-auto">
                    {items.length === 0 && (
                        <p className="text-sm text-slate-500 text-center py-6">No items left — saving will close this ticket.</p>
                    )}
                    {items.map((it, i) => (
                        <div key={i} className={"flex items-center gap-3 rounded-lg border border-slate-100 px-3 py-2 " + (it.qty === 0 ? "opacity-50" : "")}>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-slate-800 truncate">{it.name}</p>
                                <p className="text-xs text-slate-400">{rs(it.price)} each</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button onClick={() => setQty(i, -1)}
                                    className="h-7 w-7 rounded-md border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50">
                                    <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-7 text-center text-sm font-bold text-slate-800">{it.qty}</span>
                                <button onClick={() => setQty(i, +1)}
                                    className="h-7 w-7 rounded-md border flex items-center justify-center hover:opacity-80"
                                    style={{ borderColor: POS.greenBorder, color: POS.greenText, backgroundColor: POS.greenLight }}>
                                    <Plus className="h-3.5 w-3.5" />
                                </button>
                            </div>
                            <p className="w-20 text-right text-sm font-semibold text-slate-900">{rs(it.qty * it.price)}</p>
                            <button onClick={() => remove(i)} className="text-slate-300 hover:text-rose-500 transition-colors">
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Add item from the menu */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 space-y-2">
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                        <Search className="h-4 w-4 text-slate-400" />
                        <input
                            value={addQuery}
                            onChange={e => setAddQuery(e.target.value)}
                            placeholder="Search menu to add items…"
                            className="flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none"
                        />
                    </div>
                    <div className="max-h-40 overflow-y-auto space-y-1">
                        {suggestions.length === 0 && (
                            <p className="text-xs text-slate-400 text-center py-2">No menu items match &quot;{addQuery}&quot;</p>
                        )}
                        {suggestions.map(m => (
                            <button
                                key={m.name}
                                onClick={() => addItem(m.name, m.price)}
                                className="flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-white">
                                <span className="min-w-0 flex items-center gap-2">
                                    <span className="text-sm font-medium text-slate-800 truncate">{m.name}</span>
                                    <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">{m.category}</span>
                                </span>
                                <span className="flex items-center gap-2 shrink-0">
                                    <span className="text-xs text-slate-500">{rs(m.price)}</span>
                                    <span className="h-6 w-6 rounded-md flex items-center justify-center"
                                        style={{ backgroundColor: POS.greenLight, color: POS.greenText }}>
                                        <Plus className="h-3.5 w-3.5" />
                                    </span>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-sm font-bold text-slate-700">Total</span>
                    <span className="text-base font-bold" style={{ color: POS.greenBright }}>{rs(total)}</span>
                </div>
                <DialogFooter>
                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50">
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={() => { onSave(items.filter(it => it.qty > 0)); onOpenChange(false) }}
                        className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        style={{ backgroundColor: POS.green }}>
                        Save changes
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

// ─── Cart / checkout takeover (opens from "Proceed to pay") ──────────────────
const DEMO_CUSTOMERS = ["Walk-in customer", "Sushu Regmi", "Anisha Shrestha", "Ram Thapa"]
type PayMethod = "Cash" | "QR" | "Split"

function CartCheckout({ table, order, ticketNo, onBack, onUpdateOrder, onCharge }: {
    table: RestaurantTable
    order: OrderItem[]
    ticketNo: number
    onBack: () => void
    onUpdateOrder: (items: OrderItem[]) => void
    onCharge: (method: PayMethod, discount: number) => void
}) {
    const { now } = useLiveTick()
    const [customer, setCustomer] = useState<string | null>(null)
    const [method, setMethod] = useState<PayMethod>("Cash")
    const [note, setNote] = useState("")
    const [discountOpen, setDiscountOpen] = useState(false)
    const [discountInput, setDiscountInput] = useState("")

    const subtotal = order.reduce((s, it) => s + it.qty * it.price, 0)
    const discount = Math.min(Math.max(0, parseFloat(discountInput) || 0), subtotal)
    const total = subtotal - discount

    const setQty = (i: number, delta: number) => {
        const next = order
            .map((it, idx) => idx === i ? { ...it, qty: it.qty + delta } : it)
            .filter(it => it.qty > 0)
        onUpdateOrder(next)
    }
    const removeLine = (i: number) => onUpdateOrder(order.filter((_, idx) => idx !== i))

    const methods: { key: PayMethod; icon: typeof Banknote }[] = [
        { key: "Cash", icon: Banknote },
        { key: "QR", icon: QrCode },
        { key: "Split", icon: Split },
    ]

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-white">
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4">
                <button onClick={onBack} className="rounded-md p-1.5 text-slate-700 transition-colors hover:bg-slate-100">
                    <ChevronLeft className="h-6 w-6" />
                </button>
                <h2 className="text-xl font-bold text-slate-900">Cart</h2>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-5">
                {/* Ticket no · time */}
                <div className="flex items-center justify-between">
                    <span className="rounded-lg px-3.5 py-1.5 font-mono text-sm font-bold"
                        style={{ backgroundColor: POS.greenLight, color: POS.greenText }}>
                        #{ticketNo}
                    </span>
                    <span className="flex items-center gap-2 font-mono text-sm text-slate-800">
                        <Clock className="h-4 w-4" />
                        {now
                            ? now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
                              " " + now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })
                            : "—"}
                    </span>
                </div>

                {/* Customer */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="flex w-full items-center justify-between rounded-xl bg-[#f7f3fa] px-4 py-3.5 text-left transition-colors hover:bg-[#f0eaf5]">
                            <span className="flex items-center gap-3 text-slate-500">
                                <UserPlus className="h-5 w-5" />
                                <span className="text-[15px]">{customer ?? "Select customer (optional)"}</span>
                            </span>
                            <ChevronDown className="h-4 w-4 text-slate-500" />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-72">
                        {DEMO_CUSTOMERS.map(c => (
                            <DropdownMenuItem key={c} onClick={() => setCustomer(c)}>{c}</DropdownMenuItem>
                        ))}
                        {customer && (
                            <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => setCustomer(null)}>Clear selection</DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Items */}
                <div className="divide-y divide-slate-100 border-b border-slate-200">
                    {order.map((it, i) => (
                        <div key={i} className="flex items-center justify-between gap-4 py-4">
                            <div className="min-w-0">
                                <p className="text-[15px] text-slate-900">{it.name}</p>
                                <p className="mt-1 font-mono text-sm text-slate-500">{it.price.toFixed(2)} each</p>
                            </div>
                            <div className="flex items-center gap-4 shrink-0">
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setQty(i, -1)}
                                        className="h-8 w-8 rounded-md bg-slate-100 flex items-center justify-center text-slate-700 transition-colors hover:bg-slate-200">
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="w-6 text-center text-[15px] font-semibold text-slate-900">{it.qty}</span>
                                    <button onClick={() => setQty(i, +1)}
                                        className="h-8 w-8 rounded-md bg-slate-100 flex items-center justify-center text-slate-700 transition-colors hover:bg-slate-200">
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                                <span className="w-24 text-right font-mono text-[15px] font-semibold text-slate-900">
                                    {(it.qty * it.price).toFixed(2)}
                                </span>
                                <button onClick={() => removeLine(i)} className="text-rose-500 transition-colors hover:text-rose-600">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Subtotal / discount */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-[15px] font-semibold text-slate-900">Subtotal</span>
                        <span className="font-mono text-[15px] font-semibold text-slate-900">Rs {subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <button onClick={() => setDiscountOpen(v => !v)}
                            className="text-[15px] font-medium transition-opacity hover:opacity-80" style={{ color: POS.green }}>
                            + Add Discount
                        </button>
                        <button onClick={() => setDiscountOpen(v => !v)} className="transition-opacity hover:opacity-80" style={{ color: POS.green }}>
                            <Pencil className="h-4 w-4" />
                        </button>
                    </div>
                    {discountOpen && (
                        <div className="flex items-center gap-3">
                            <Input
                                type="number"
                                min={0}
                                max={subtotal}
                                placeholder="Discount amount (Rs)"
                                value={discountInput}
                                onChange={e => setDiscountInput(e.target.value)}
                                className="max-w-60"
                            />
                            {discount > 0 && (
                                <span className="font-mono text-sm text-rose-500">− Rs {discount.toFixed(2)}</span>
                            )}
                        </div>
                    )}
                </div>

                {/* Total */}
                <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                    <span className="text-2xl font-bold text-slate-900">Total</span>
                    <span className="font-mono text-2xl font-bold" style={{ color: POS.greenBright }}>Rs {total.toFixed(2)}</span>
                </div>

                {/* Note */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3.5">
                    <StickyNote className="h-5 w-5 text-slate-400" />
                    <input
                        value={note}
                        onChange={e => setNote(e.target.value)}
                        placeholder="Add a note (optional)"
                        className="flex-1 bg-transparent text-[15px] text-slate-700 placeholder:text-slate-400 outline-none"
                    />
                </div>
            </div>

            {/* Bottom bar */}
            <div className="flex items-center justify-between gap-4 border-t border-slate-100 px-6 py-4">
                <div className="flex gap-3">
                    {methods.map(({ key, icon: Icon }) => (
                        <button
                            key={key}
                            onClick={() => setMethod(key)}
                            className="flex items-center gap-2 rounded-xl border px-5 py-3 text-[15px] font-semibold transition-colors"
                            style={method === key
                                ? { borderColor: POS.green, color: POS.greenText, backgroundColor: POS.greenLight }
                                : { borderColor: "#e2e8f0", color: "#334155", backgroundColor: "white" }}>
                            <Icon className="h-5 w-5" /> {key}
                        </button>
                    ))}
                </div>
                <button
                    onClick={() => onCharge(method, discount)}
                    className="rounded-xl px-7 py-3.5 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: POS.green }}>
                    Charge&ensp;Rs {total.toFixed(2)}
                </button>
            </div>
        </div>
    )
}

// Snapshot of a paid ticket shown under "Close Ticket"
export interface ClosedTicket {
    id: string
    name: string
    items: OrderItem[]
    total: number
    method: PayMethod
    discount?: number
}

function GridView({ tables, orders, closedTickets, onAddTable, onSetStatus, onDeleteTable, onUpdateOrder, onPay }: {
    tables: RestaurantTable[]
    orders: Record<string, OrderItem[]>
    closedTickets: ClosedTicket[]
    onAddTable: (name: string, seats: number, zone: TableZone) => void
    onSetStatus: (id: string, status: TableStatus) => void
    onDeleteTable: (id: string) => void
    onUpdateOrder: (id: string, items: OrderItem[]) => void
    onPay: (id: string, method: PayMethod, discount: number) => void
}) {
    const [selected, setSelected] = useState<RestaurantTable | null>(null)
    const [ticketTab, setTicketTab] = useState<"open" | "close">("open")
    const [layout, setLayout] = useState<"list" | "grid">("grid")
    const [query, setQuery] = useState("")
    const [addOpen, setAddOpen] = useState(false)
    const [editingTable, setEditingTable] = useState<RestaurantTable | null>(null)
    const [payingTable, setPayingTable] = useState<RestaurantTable | null>(null)

    // if the ticket being paid empties out (all lines deleted), leave the cart
    const payingOrder = payingTable ? orders[payingTable.id] ?? [] : []
    useEffect(() => {
        if (payingTable && payingOrder.length === 0) setPayingTable(null)
    }, [payingTable, payingOrder.length])
    const { elapsedMin } = useLiveTick()
    const liveMinutes = (t: RestaurantTable) =>
        t.status === "Occupied" && t.seatedMinutes != null ? t.seatedMinutes + elapsedMin : null

    const [statusFilter, setStatusFilter] = useState<"all" | TableStatus>("all")

    const matches = (name: string) => name.toLowerCase().includes(query.trim().toLowerCase())
    const openTickets = useMemo(() =>
        tables.filter(t => (orders[t.id] ?? []).length > 0 && matches(displayName(t))),
        [query, tables, orders]) // eslint-disable-line react-hooks/exhaustive-deps
    const visibleClosed = closedTickets.filter(t => matches(t.name))

    const statusChips: { key: "all" | TableStatus; label: string; color: string }[] = [
        { key: "all",            label: "All",      color: "#334155" },
        { key: "Available",      label: "Free",     color: POS.green },
        { key: "Occupied",       label: "Occupied", color: POS.occupied },
        { key: "Reserved",       label: "Reserved", color: "#d97706" },
        { key: "Needs Cleaning", label: "Cleaning", color: "#64748b" },
    ]
    const statusCount = (key: "all" | TableStatus) =>
        key === "all" ? tables.length : tables.filter(t => t.status === key).length
    const visibleTables = statusFilter === "all" ? tables : tables.filter(t => t.status === statusFilter)

    const ticketGridCls = layout === "grid"
        ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-start"
        : "grid grid-cols-1 gap-4 items-start max-w-2xl"

    return (
        <div className="space-y-8">
            {/* ── Status filter chips ── */}
            <div className="flex flex-wrap items-center gap-2">
                {statusChips.map(chip => {
                    const active = statusFilter === chip.key
                    return (
                        <button
                            key={chip.key}
                            onClick={() => setStatusFilter(chip.key)}
                            className={"flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-all " +
                                (active ? "shadow-sm" : "bg-white border-slate-200 text-slate-500 hover:border-slate-300")}
                            style={active ? { backgroundColor: chip.color, borderColor: chip.color, color: "white" } : undefined}
                        >
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: active ? "white" : chip.color }} />
                            {chip.label}
                            <span className={"rounded-full px-1.5 py-0.5 text-[10px] font-bold " +
                                (active ? "bg-white/25 text-white" : "bg-slate-100 text-slate-500")}>
                                {statusCount(chip.key)}
                            </span>
                        </button>
                    )
                })}
            </div>

            {/* ── Tables (POS grid) ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {visibleTables.map(table => {
                    const s = posStatus(table.status)
                    const isSel = selected?.id === table.id
                    return (
                        <div
                            key={table.id}
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelected(isSel ? null : table)}
                            onKeyDown={e => e.key === "Enter" && setSelected(isSel ? null : table)}
                            className={"relative cursor-pointer rounded-2xl bg-white p-5 text-left shadow-sm transition-all hover:shadow-md " +
                                (s.highlight ? "border-2" : "border border-slate-200") +
                                (isSel ? " ring-2 ring-offset-2 ring-[#689f38]" : "")}
                            style={s.highlight ? { borderColor: s.color } : undefined}
                        >
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-sm font-medium" style={{ color: s.color }}>
                                    <Armchair className="h-5 w-5" /> {s.label}
                                </span>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <button
                                            onClick={e => e.stopPropagation()}
                                            className="-m-1.5 rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                                            <MoreVertical className="h-4 w-4" />
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" onClick={e => e.stopPropagation()}>
                                        {table.status !== "Available" && (
                                            <DropdownMenuItem onClick={() => onSetStatus(table.id, "Available")}>
                                                Mark as Free
                                            </DropdownMenuItem>
                                        )}
                                        {table.status !== "Occupied" && (
                                            <DropdownMenuItem onClick={() => onSetStatus(table.id, "Occupied")}>
                                                Mark as Occupied
                                            </DropdownMenuItem>
                                        )}
                                        {table.status !== "Reserved" && (
                                            <DropdownMenuItem onClick={() => onSetStatus(table.id, "Reserved")}>
                                                Mark as Reserved
                                            </DropdownMenuItem>
                                        )}
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            className="text-rose-600 focus:text-rose-600"
                                            onClick={() => { onDeleteTable(table.id); if (isSel) setSelected(null) }}>
                                            Delete table
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                            <p className="mt-3 text-xl font-semibold text-slate-900">{displayName(table)}</p>
                            <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                                <Users className="h-4 w-4" /> {table.capacity} seats
                            </p>
                            {table.status === "Occupied" && (
                                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                                    <span className="font-mono font-bold" style={{ color: POS.greenBright }}>
                                        {table.currentBill > 0 ? rs(table.currentBill) : "No order yet"}
                                    </span>
                                    {liveMinutes(table) != null && (
                                        <span className="flex items-center gap-1 font-medium text-slate-400">
                                            <Clock className="h-3.5 w-3.5" /> {formatMinutes(liveMinutes(table)!)}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
            {visibleTables.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-10 text-center">
                    <p className="text-sm font-medium text-slate-500">No tables with this status</p>
                </div>
            )}

            {/* ── Tickets ── */}
            <div className="space-y-5">
                {/* Open / Close toggle */}
                <div className="flex rounded-full border border-slate-200 bg-white overflow-hidden shadow-sm">
                    <button
                        onClick={() => setTicketTab("open")}
                        className="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold rounded-full transition-colors"
                        style={ticketTab === "open" ? { backgroundColor: POS.green, color: "white" } : { color: POS.green }}>
                        Open Ticket
                        <span className={"rounded-full px-2 py-0.5 text-[11px] font-bold " +
                            (ticketTab === "open" ? "bg-white/25 text-white" : "bg-[#f1f8e9] text-[#558b2f]")}>
                            {openTickets.length}
                        </span>
                    </button>
                    <button
                        onClick={() => setTicketTab("close")}
                        className="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold rounded-full transition-colors"
                        style={ticketTab === "close" ? { backgroundColor: POS.green, color: "white" } : { color: POS.green }}>
                        Close Ticket
                        <span className={"rounded-full px-2 py-0.5 text-[11px] font-bold " +
                            (ticketTab === "close" ? "bg-white/25 text-white" : "bg-[#f1f8e9] text-[#558b2f]")}>
                            {closedTickets.length}
                        </span>
                    </button>
                </div>

                {/* Search */}
                <div className="flex items-center gap-3">
                    <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                        <input
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            placeholder="Search"
                            className="flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none"
                        />
                        <Search className="h-4 w-4 text-slate-400" />
                    </div>
                    <div className="flex rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                        <button
                            onClick={() => setLayout("list")}
                            className="p-2.5 transition-colors"
                            style={layout === "list" ? { backgroundColor: POS.green, color: "white" } : { color: "#94a3b8" }}>
                            <List className="h-4 w-4" />
                        </button>
                        <button
                            onClick={() => setLayout("grid")}
                            className="p-2.5 transition-colors"
                            style={layout === "grid" ? { backgroundColor: POS.green, color: "white" } : { color: "#94a3b8" }}>
                            <LayoutGrid className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {ticketTab === "open" ? (
                    openTickets.length > 0 ? (
                        <div className={ticketGridCls}>
                            {openTickets.map(t => (
                                <PosTicketCard
                                    key={t.id}
                                    table={t}
                                    order={orders[t.id] ?? []}
                                    highlighted={selected?.id === t.id}
                                    liveMinutes={liveMinutes(t)}
                                    onUpdateItems={() => setEditingTable(t)}
                                    onPay={() => setPayingTable(t)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center">
                            <p className="text-sm font-medium text-slate-500">No open tickets{query ? " match your search" : ""}</p>
                        </div>
                    )
                ) : visibleClosed.length > 0 ? (
                    <div className={ticketGridCls}>
                        {visibleClosed.map(t => (
                            <div key={t.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                                <div className="p-4 flex items-start gap-3">
                                    <div className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center font-bold text-base bg-slate-100 text-slate-500">
                                        {t.name.charAt(0)}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-bold text-slate-900 text-base truncate">{t.name}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">{t.items.length} items</p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <p className="text-[10px] font-semibold tracking-wider text-slate-400">TOTAL</p>
                                        <p className="font-bold text-lg leading-tight" style={{ color: POS.greenBright }}>{rs(t.total)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2.5 text-xs font-bold uppercase tracking-wide"
                                    style={{ color: POS.greenText, backgroundColor: POS.greenLight }}>
                                    <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4" /> Paid · {t.method}</span>
                                    {t.discount != null && <span className="normal-case font-semibold text-rose-500">− {rs(t.discount)} off</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center">
                        <Receipt className="mx-auto h-6 w-6 text-slate-300" />
                        <p className="mt-2 text-sm font-medium text-slate-500">No closed tickets{query ? " match your search" : " yet today"}</p>
                    </div>
                )}
            </div>

            {/* Floating Add table (matches the POS FAB) */}
            <button
                onClick={() => setAddOpen(true)}
                className="fixed bottom-8 right-8 z-40 flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
                style={{ backgroundColor: POS.green }}>
                <Plus className="h-5 w-5" /> Add table
            </button>

            <AddTableDialog open={addOpen} onOpenChange={setAddOpen} onAdd={onAddTable} />
            <UpdateItemsDialog
                table={editingTable}
                order={editingTable ? orders[editingTable.id] ?? [] : []}
                onOpenChange={open => { if (!open) setEditingTable(null) }}
                onSave={items => editingTable && onUpdateOrder(editingTable.id, items)}
            />
            {payingTable && payingOrder.length > 0 && (
                <CartCheckout
                    table={payingTable}
                    order={payingOrder}
                    ticketNo={tables.findIndex(t => t.id === payingTable.id) + 1}
                    onBack={() => setPayingTable(null)}
                    onUpdateOrder={items => onUpdateOrder(payingTable.id, items)}
                    onCharge={(method, discount) => { onPay(payingTable.id, method, discount); setPayingTable(null) }}
                />
            )}
        </div>
    )
}

// ─── Shared AI Sidebar ────────────────────────────────────────────────────────
function AISidebar({ selectedTableId }: { selectedTableId?: string }) {
    const [done, setDone] = useState<string[]>([])
    const pending = tableAISuggestions.filter(s => !done.includes(s.id))
    return (
        <div className="space-y-6">
            <Card className="shadow-sm border-slate-200 overflow-hidden">
                <CardHeader className="bg-gradient-to-br from-violet-600 to-purple-700 text-white pb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-white/20 p-2 rounded-lg"><Sparkles className="w-6 h-6 text-white" /></div>
                        <CardTitle className="text-xl text-white">AI Floor Assistant</CardTitle>
                    </div>
                    <CardDescription className="text-violet-100 font-medium">Live table actions, ranked by impact</CardDescription>
                </CardHeader>
                <CardContent className="p-5 space-y-4 pt-6">
                    {pending.length === 0 && (
                        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-8 text-center">
                            <CheckCircle2 className="mx-auto h-6 w-6 text-emerald-400" />
                            <p className="mt-2 text-sm font-medium text-slate-600">All caught up</p>
                            <p className="text-xs text-slate-400 mt-0.5">Every suggestion has been actioned.</p>
                        </div>
                    )}
                    {pending.map(suggestion => {
                        const highlight = selectedTableId === suggestion.tableId
                        const linked = floorPlanData.find(t => t.id === suggestion.tableId)
                        return (
                            <div key={suggestion.id} className={"relative p-4 rounded-xl border bg-white shadow-sm hover:shadow-md transition-all " +
                                (highlight ? "border-violet-300 ring-2 ring-violet-200" : "border-slate-100")}>
                                <div className={"absolute top-0 left-0 w-1.5 h-full rounded-l-xl " + getPriorityColor(suggestion.priority)} />
                                <div className="pl-3">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                                            {suggestion.type === "alert"    && <Bell className="w-4 h-4 text-rose-500" />}
                                            {suggestion.type === "upsell"   && <DollarSign className="w-4 h-4 text-emerald-500" />}
                                            {suggestion.type === "optimize" && <PlusCircle className="w-4 h-4 text-amber-500" />}
                                            {suggestion.title}
                                        </h4>
                                        <Badge variant="outline" className="text-[10px] uppercase font-bold text-slate-500 ml-2 shrink-0">
                                            {linked ? `T${linked.name}` : suggestion.tableId}
                                        </Badge>
                                    </div>
                                    <p className="text-xs text-slate-600 leading-relaxed">{suggestion.message}</p>
                                    <div className="mt-3 flex justify-end">
                                        <button
                                            onClick={() => setDone(prev => [...prev, suggestion.id])}
                                            className="inline-flex items-center gap-1 text-[10px] font-bold text-violet-600 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-lg transition-colors">
                                            Take Action <ArrowRight className="h-3 w-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </CardContent>
            </Card>
        </div>
    )
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export function TablesSection() {
    const [view, setView] = useState<"floorplan" | "grid">("grid")
    const [tables, setTables] = useState<RestaurantTable[]>(floorPlanData)
    const [orders, setOrders] = useState<Record<string, OrderItem[]>>(tableOrders)
    const [closedTickets, setClosedTickets] = useState<ClosedTicket[]>([])
    const newTableSeq = useRef(0)

    const addTable = (name: string, capacity: number, zone: TableZone) => {
        newTableSeq.current += 1
        setTables(prev => [...prev, {
            id: "NEW-" + newTableSeq.current,
            name,
            status: "Available",
            capacity,
            currentBill: 0,
            zone,
            // stagger new tables along the bottom of the floor canvas
            position: { x: 14 + ((prev.length * 17) % 70), y: 90 },
            shape: "square",
        }])
    }

    const freeTable = (t: RestaurantTable): RestaurantTable => ({
        ...t, status: "Available", currentBill: 0,
        seated: undefined, seatedMinutes: undefined, waiter: undefined, course: undefined, attention: undefined,
    })

    const setTableStatus = (id: string, status: TableStatus) => {
        setTables(prev => prev.map(t => {
            if (t.id !== id) return t
            if (status === "Available") return freeTable(t)
            if (status === "Occupied") return { ...t, status, seated: t.seated ?? 0, seatedMinutes: t.seatedMinutes ?? 0 }
            return { ...t, status }
        }))
        // freeing a table also voids its open ticket
        if (status === "Available") setOrders(prev => { const { [id]: _, ...rest } = prev; return rest })
    }

    const deleteTable = (id: string) => {
        setTables(prev => prev.filter(t => t.id !== id))
        setOrders(prev => { const { [id]: _, ...rest } = prev; return rest })
    }

    const updateOrder = (id: string, items: OrderItem[]) => {
        if (items.length === 0) {
            // last item removed → ticket is gone, table opens up
            setOrders(prev => { const { [id]: _, ...rest } = prev; return rest })
            setTables(prev => prev.map(t => t.id === id ? freeTable(t) : t))
            return
        }
        setOrders(prev => ({ ...prev, [id]: items }))
        const total = items.reduce((s, it) => s + it.qty * it.price, 0)
        setTables(prev => prev.map(t => t.id === id ? { ...t, currentBill: total } : t))
    }

    const payTicket = (id: string, method: PayMethod = "Cash", discount = 0) => {
        const table = tables.find(t => t.id === id)
        const items = orders[id] ?? []
        if (!table || items.length === 0) return
        const gross = items.reduce((s, it) => s + it.qty * it.price, 0)
        const applied = Math.min(Math.max(0, discount), gross)
        setClosedTickets(prev => [{
            id: id + "-closed-" + (prev.length + 1),
            name: displayName(table),
            items,
            total: gross - applied,
            method,
            discount: applied > 0 ? applied : undefined,
        }, ...prev])
        setOrders(prev => { const { [id]: _, ...rest } = prev; return rest })
        setTables(prev => prev.map(t => t.id === id ? freeTable(t) : t))
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl w-fit">
                <button
                    onClick={() => setView("grid")}
                    className={"flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 " +
                        (view === "grid" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >
                    <LayoutGrid className="w-4 h-4" /> Grid View
                </button>
                <button
                    onClick={() => setView("floorplan")}
                    className={"flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 " +
                        (view === "floorplan" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >
                    <Map className="w-4 h-4" /> Floor Plan
                </button>
            </div>

            {view === "floorplan"
                ? <FloorPlanView allTables={tables} orders={orders} />
                : <GridView
                    tables={tables}
                    orders={orders}
                    closedTickets={closedTickets}
                    onAddTable={addTable}
                    onSetStatus={setTableStatus}
                    onDeleteTable={deleteTable}
                    onUpdateOrder={updateOrder}
                    onPay={payTicket}
                />}
        </div>
    )
}
