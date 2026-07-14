"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { floorPlanData, tableAISuggestions, tableOrders, RestaurantTable, TableZone } from "@/lib/tables-data"
import {
    Users, Clock, DollarSign, Bell, Sparkles, PlusCircle, LayoutGrid, Map,
    Grid2x2, Utensils, ArrowRight, TrendingUp, DoorOpen, CircleUserRound, Receipt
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
const getStatusBadgeClass = (status: string) => {
    switch (status) {
        case "Available":      return "bg-emerald-100 text-emerald-800"
        case "Occupied":       return "bg-blue-100 text-blue-800"
        case "Reserved":       return "bg-amber-100 text-amber-800"
        case "Needs Cleaning": return "bg-rose-100 text-rose-800"
        default:               return "bg-slate-100 text-slate-600"
    }
}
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
function FloorPlanView() {
    const [selected, setSelected] = useState<RestaurantTable | null>(null)
    const [zone, setZone] = useState<TableZone>("Indoor")
    const [metric, setMetric] = useState<Metric>("status")
    const { now, elapsedMin } = useLiveTick()

    const tables = useMemo(() => floorPlanData.filter(t => t.zone === zone), [zone])
    const zoneCounts = useMemo(() => ({
        Indoor: floorPlanData.filter(t => t.zone === "Indoor").length,
        Outdoor: floorPlanData.filter(t => t.zone === "Outdoor").length,
    }), [])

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
                {selected && <TableDetail table={selected} liveMinutes={liveMinutes(selected)} />}
            </div>

            {/* AI sidebar */}
            <AISidebar selectedTableId={selected?.id} />
        </div>
    )
}

// ─── Table detail card ────────────────────────────────────────────────────────
function TableDetail({ table, liveMinutes }: { table: RestaurantTable; liveMinutes: number | null }) {
    const order = tableOrders[table.id] ?? []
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

// ─── Grid View ────────────────────────────────────────────────────────────────
function GridView() {
    const [selected, setSelected] = useState<RestaurantTable | null>(null)
    const { elapsedMin } = useLiveTick()
    const liveMinutes = (t: RestaurantTable) =>
        t.status === "Occupied" && t.seatedMinutes != null ? t.seatedMinutes + elapsedMin : null

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {floorPlanData.map(table => {
                        const lm = liveMinutes(table)
                        return (
                            <button
                                key={table.id}
                                onClick={() => setSelected(table)}
                                className={"group relative p-5 rounded-2xl border-2 text-left transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 bg-white " +
                                    (selected?.id === table.id ? "ring-2 ring-slate-900 ring-offset-2 shadow-lg border-slate-300" : "border-slate-200 shadow-sm")}
                            >
                                <div className={"absolute top-0 inset-x-0 h-1.5 rounded-t-2xl " + getStatusSolid(table.status)} />
                                <div className="mt-2 flex items-start justify-between mb-4">
                                    <div>
                                        <p className="font-bold text-slate-900 text-base">Table {table.name}</p>
                                        <p className="text-xs text-slate-400 mt-0.5">{table.zone} · cap {table.capacity}</p>
                                    </div>
                                    <Badge className={getStatusBadgeClass(table.status) + " border-none text-[10px] font-bold px-2 py-0.5"}>
                                        {table.status}
                                    </Badge>
                                </div>
                                <div className="space-y-2 text-xs text-slate-500">
                                    <div className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /><span>Covers: <span className="font-semibold text-slate-700">{table.seated ?? 0}/{table.capacity}</span></span></div>
                                    {table.waiter && <div className="flex items-center gap-2"><Sparkles className="w-3.5 h-3.5" /><span>Server: <span className="font-semibold text-slate-700">{table.waiter}</span></span></div>}
                                    {lm != null && <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /><span>Seated: <span className="font-semibold text-slate-700">{formatMinutes(lm)}</span></span></div>}
                                    {table.currentBill > 0 && <div className="flex items-center gap-2"><DollarSign className="w-3.5 h-3.5" /><span>Bill: <span className="font-semibold text-emerald-700">${table.currentBill.toFixed(2)}</span></span></div>}
                                </div>
                            </button>
                        )
                    })}
                </div>

                {selected && <TableDetail table={selected} liveMinutes={liveMinutes(selected)} />}
            </div>

            <AISidebar selectedTableId={selected?.id} />
        </div>
    )
}

// ─── Shared AI Sidebar ────────────────────────────────────────────────────────
function AISidebar({ selectedTableId }: { selectedTableId?: string }) {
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
                    {tableAISuggestions.map(suggestion => {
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
                                        <button className="inline-flex items-center gap-1 text-[10px] font-bold text-violet-600 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-lg transition-colors">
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
    const [view, setView] = useState<"floorplan" | "grid">("floorplan")

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl w-fit">
                <button
                    onClick={() => setView("floorplan")}
                    className={"flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 " +
                        (view === "floorplan" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >
                    <Map className="w-4 h-4" /> Floor Plan
                </button>
                <button
                    onClick={() => setView("grid")}
                    className={"flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 " +
                        (view === "grid" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >
                    <LayoutGrid className="w-4 h-4" /> Grid View
                </button>
            </div>

            {view === "floorplan" ? <FloorPlanView /> : <GridView />}
        </div>
    )
}
