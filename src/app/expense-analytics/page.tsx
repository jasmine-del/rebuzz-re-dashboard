"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft, CalendarIcon, ChevronDown, Download,
  ChevronUp, Check, ArrowUpRight, ArrowDownRight, Zap, AlertTriangle, Info
} from "lucide-react"
import { AreaChart, Area, ResponsiveContainer } from "recharts"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table"
import {
  costRatios, spendOverview, categorySpends, topSuppliers,
  supplierOtherCount, supplierOtherAmount, supplierTopPercent,
  budgetLines, deliveryData, wastageData, gasData, taxBridge,
  formatRs, type CostRatio, type BudgetLine
} from "@/lib/expenseData"
import { ExpenseOverview } from "@/components/dashboard/expense-analytics/expense-overview"

// ─── Helpers ─── 

const STATUS_STYLES = {
  healthy: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', bar: 'bg-emerald-500', label: 'Healthy' },
  watch:   { bg: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200',   bar: 'bg-amber-500',   label: 'At limit' },
  high:    { bg: 'bg-red-50',     text: 'text-red-700',     border: 'border-red-200',     bar: 'bg-red-500',     label: 'High' },
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="pt-2 pb-1">
      <h2 className="text-[17px] font-bold text-slate-900">{title}</h2>
      <p className="text-[13px] text-slate-500 mt-0.5">{subtitle}</p>
    </div>
  )
}

function AnimatedBar({ width, color, delay = 0 }: { width: number; color: string; delay?: number }) {
  const [w, setW] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setW(width), 50 + delay)
    return () => clearTimeout(t)
  }, [width, delay])
  return (
    <div
      className={`h-full rounded-full ${color}`}
      style={{ width: `${w}%`, transition: 'width 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
    />
  )
}

function ChangeArrow({ value, invertColor = false }: { value: number; invertColor?: boolean }) {
  if (value === 0) return <span className="text-[12px] text-slate-400 font-medium">flat</span>
  // For costs: UP is bad (red), DOWN is good (green) — unless invertColor
  const isUp = value > 0
  const colorClass = invertColor
    ? (isUp ? 'text-emerald-600' : 'text-red-600')
    : (isUp ? 'text-red-600' : 'text-emerald-600')
  return (
    <span className={`inline-flex items-center gap-0.5 text-[12px] font-semibold ${colorClass}`}>
      {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
      {Math.abs(value).toFixed(1)}{value > 1 || value < -1 ? '%' : 'pt'}
    </span>
  )
}

// ─── Cost Health Card ───

function CostHealthCard({ data, index }: { data: CostRatio; index: number }) {
  const s = STATUS_STYLES[data.status]
  // Target position on bar: map so target sits at ~62.5% of bar width
  const targetPos = 62.5
  // Fill: if percent > target, fill overshoots target tick
  const fillPct = (data.percent / data.target) * targetPos

  return (
    <div className="bg-white rounded-[20px] border border-[#ECEFF5] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl" aria-hidden="true">{data.emoji}</span>
          <span className="text-[13px] font-semibold text-slate-700">{data.label}</span>
        </div>
        <Badge className={`${s.bg} ${s.text} border ${s.border} text-[11px] font-semibold px-2 py-0.5 hover:${s.bg}`}>
          {s.label}
        </Badge>
      </div>

      <div className="flex items-end gap-2">
        <span className="text-[32px] font-bold text-slate-900 leading-none tabular-nums">{data.percent}%</span>
        <ChangeArrow value={data.change} />
      </div>

      {/* Track bar */}
      <div className="relative h-2 bg-slate-100 rounded-full overflow-visible" aria-label={`${data.label} ${data.percent}% of revenue, target ${data.target}%`}>
        <AnimatedBar width={Math.min(fillPct, 100)} color={s.bar} delay={index * 100} />
        {/* Target tick */}
        <div
          className="absolute top-[-3px] w-0.5 h-[14px] bg-slate-400 rounded-full"
          style={{ left: `${targetPos}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span>of revenue</span>
        <span>target ≤ {data.target}%</span>
      </div>
    </div>
  )
}

// ─── Spend Overview ───

function SpendOverviewCard() {
  const d = spendOverview
  return (
    <div className="bg-white rounded-[20px] border border-[#ECEFF5] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Total spend */}
        <div>
          <p className="text-[13px] text-slate-500 font-medium mb-1">Total spend</p>
          <p className="text-[28px] font-bold text-slate-900 tabular-nums leading-tight">{formatRs(d.totalSpend)}</p>
          <div className="mt-1">
            <ChangeArrow value={d.totalSpendChange} />
            <span className="text-[11px] text-slate-400 ml-1">vs last month</span>
          </div>
        </div>

        {/* Net profit */}
        <div>
          <p className="text-[13px] text-slate-500 font-medium mb-1">Net profit</p>
          <p className="text-[28px] font-bold text-emerald-700 tabular-nums leading-tight">{formatRs(d.netProfit)}</p>
          <p className="text-[12px] text-slate-500 mt-1 font-medium">{d.profitMargin}% margin</p>
        </div>

        {/* Fixed vs Variable */}
        <div>
          <p className="text-[13px] text-slate-500 font-medium mb-3">Fixed vs variable</p>
          <div className="h-6 rounded-full overflow-hidden flex bg-slate-100">
            <AnimatedBar width={d.fixedPercent} color="bg-slate-700" />
            <AnimatedBar width={d.variablePercent} color="bg-[#2F6BED]" delay={200} />
          </div>
          <div className="flex justify-between mt-3 text-[11px]">
            <div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <span className="font-semibold text-slate-700">Fixed {d.fixedPercent}%</span>
              </div>
              <p className="text-slate-400 mt-0.5 pl-3.5">{formatRs(d.fixedAmount)}</p>
              <p className="text-slate-400 pl-3.5">{d.fixedItems}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1.5 justify-end">
                <div className="w-2 h-2 rounded-full bg-[#2F6BED]" />
                <span className="font-semibold text-slate-700">Variable {d.variablePercent}%</span>
              </div>
              <p className="text-slate-400 mt-0.5 pr-3.5">{formatRs(d.variableAmount)}</p>
              <p className="text-slate-400 pr-3.5">{d.variableItems}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Spend by Category ───

function SpendByCategoryCard() {
  const maxAmount = Math.max(...categorySpends.map(c => c.amount))
  return (
    <div className="bg-white rounded-[20px] border border-[#ECEFF5] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-6">
      <h3 className="text-[15px] font-bold text-slate-800 mb-5">Spend by category</h3>
      <div className="space-y-4">
        {categorySpends.map((cat, i) => (
          <div key={cat.name} className="flex items-center gap-3">
            <span className="text-lg shrink-0 w-6 text-center" aria-hidden="true">{cat.emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[13px] font-medium text-slate-700 truncate">{cat.name}</span>
                <div className="text-right shrink-0 ml-3">
                  <span className="text-[13px] font-bold text-slate-900 tabular-nums">{formatRs(cat.amount)}</span>
                  <div className="mt-0.5">
                    <ChangeArrow value={cat.change} />
                  </div>
                </div>
              </div>
              <div className="h-[6px] bg-slate-100 rounded-full overflow-hidden">
                <AnimatedBar width={(cat.amount / maxAmount) * 100} color="bg-[#2F6BED]" delay={i * 80} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Top Suppliers ───

function TopSuppliersCard() {
  const maxAmount = Math.max(...topSuppliers.map(s => s.amount))
  return (
    <div className="bg-white rounded-[20px] border border-[#ECEFF5] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-6 flex flex-col">
      <h3 className="text-[15px] font-bold text-slate-800 mb-5">Top suppliers</h3>
      <p className="text-[12px] text-slate-500 -mt-3 mb-4">Who you pay the most</p>

      <div className="space-y-4 flex-1">
        {topSuppliers.map((sup, i) => (
          <div key={sup.rank}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-md bg-[#EAF0FE] text-[#2F6BED] text-[10px] font-bold flex items-center justify-center shrink-0">
                  {sup.rank}
                </div>
                <span className="text-[13px] font-medium text-slate-700">{sup.name}</span>
              </div>
              <div className="text-right shrink-0 ml-2">
                <span className="text-[13px] font-bold text-slate-900 tabular-nums">{formatRs(sup.amount)}</span>
                <p className="text-[11px] text-slate-400">{sup.percentOfPurchases}% of purchases</p>
              </div>
            </div>
            <div className="h-[5px] bg-slate-100 rounded-full overflow-hidden">
              <AnimatedBar width={(sup.amount / maxAmount) * 100} color="bg-gradient-to-r from-[#2F6BED] to-[#6B9EF7]" delay={i * 100} />
            </div>
          </div>
        ))}

        {/* Other vendors row */}
        <div className="flex items-center justify-between pt-1 text-slate-400">
          <span className="text-[12px]">Other {supplierOtherCount} vendors</span>
          <span className="text-[12px] font-medium tabular-nums">{formatRs(supplierOtherAmount)}</span>
        </div>
      </div>

      {/* Callout */}
      <div className="mt-5 bg-[#EAF0FE] rounded-xl p-3.5 flex items-start gap-2.5">
        <Zap className="w-4 h-4 text-[#2F6BED] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[12px] text-[#2F6BED] font-medium leading-relaxed">
          Your top 5 of 20 vendors are {supplierTopPercent}% of all purchases — negotiate these first.
        </p>
      </div>
    </div>
  )
}

// ─── Budget vs Actual ───

function BudgetTable() {
  function variancePill(line: BudgetLine) {
    const diff = line.actual - line.budget
    if (diff === 0) return <Badge className="bg-slate-100 text-slate-500 border-slate-200 text-[11px] font-semibold hover:bg-slate-100">on budget</Badge>
    if (diff > 0) return (
      <Badge className="bg-red-50 text-red-700 border-red-200 text-[11px] font-semibold hover:bg-red-50 gap-0.5">
        <ChevronUp className="w-3 h-3" /> {formatRs(diff)} over
      </Badge>
    )
    return (
      <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[11px] font-semibold hover:bg-emerald-50 gap-0.5">
        <Check className="w-3 h-3" /> {formatRs(Math.abs(diff))} under
      </Badge>
    )
  }

  return (
    <div className="bg-white rounded-[20px] border border-[#ECEFF5] shadow-[0_6px_18px_rgba(16,24,40,.05)] overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50/80">
          <TableRow>
            <TableHead className="text-[12px] font-semibold text-slate-500 uppercase tracking-wider pl-6">Category</TableHead>
            <TableHead className="text-[12px] font-semibold text-slate-500 uppercase tracking-wider text-right">Budget</TableHead>
            <TableHead className="text-[12px] font-semibold text-slate-500 uppercase tracking-wider text-right">Actual</TableHead>
            <TableHead className="text-[12px] font-semibold text-slate-500 uppercase tracking-wider text-right pr-6">Variance</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {budgetLines.map((line) => (
            <TableRow key={line.category} className="hover:bg-slate-50/50 transition-colors">
              <TableCell className="font-medium text-[13px] text-slate-800 pl-6">{line.category}</TableCell>
              <TableCell className="text-right text-[13px] text-slate-600 tabular-nums">{formatRs(line.budget)}</TableCell>
              <TableCell className="text-right text-[13px] text-slate-900 font-semibold tabular-nums">{formatRs(line.actual)}</TableCell>
              <TableCell className="text-right pr-6">{variancePill(line)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

// ─── Leak Cards ───

function DeliveryCard() {
  const d = deliveryData
  return (
    <div className="bg-white rounded-[20px] border border-[#ECEFF5] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl" aria-hidden="true">🛵</span>
        <h3 className="text-[15px] font-bold text-slate-800">Delivery commission</h3>
      </div>
      <p className="text-[28px] font-bold text-amber-700 tabular-nums leading-tight">{formatRs(d.totalCommission)}</p>
      <p className="text-[12px] text-slate-500 mt-1">{d.blendedCut}% blended cut · {formatRs(d.netReceived)} reached you</p>

      <div className="mt-5 space-y-3">
        {d.platforms.map(p => (
          <div key={p.name} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2">
              <span aria-hidden="true">{p.emoji}</span>
              <div>
                <span className="text-[13px] font-medium text-slate-700">{p.name}</span>
                <p className="text-[11px] text-slate-400 tabular-nums">Gross {formatRs(p.gross)}</p>
              </div>
            </div>
            <span className="text-[13px] font-bold text-red-600 tabular-nums">
              −{formatRs(p.commission)} ({p.commissionPct}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function WastageCard() {
  const d = wastageData
  const isOverTarget = d.foodCostPercent > d.target
  return (
    <div className="bg-white rounded-[20px] border border-[#ECEFF5] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl" aria-hidden="true">🗑️</span>
        <h3 className="text-[15px] font-bold text-slate-800">Wastage & spoilage</h3>
      </div>
      <p className="text-[28px] font-bold text-red-600 tabular-nums leading-tight">{formatRs(d.total)}</p>
      <p className="text-[12px] text-slate-500 mt-1">
        <span className={isOverTarget ? 'text-red-600 font-semibold' : ''}>{d.foodCostPercent}%</span> of food cost · target under {d.target}%
      </p>

      <div className="mt-5 space-y-2">
        {d.items.map(item => (
          <div key={item.name} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-none">
            <span className="text-[13px] text-slate-600">{item.name}</span>
            <span className="text-[13px] font-semibold text-slate-900 tabular-nums">{formatRs(item.amount)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function GasCard() {
  const d = gasData
  return (
    <div className="bg-white rounded-[20px] border border-[#ECEFF5] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl" aria-hidden="true">🔥</span>
        <h3 className="text-[15px] font-bold text-slate-800">LPG / gas spend</h3>
      </div>
      <p className="text-[28px] font-bold text-amber-700 tabular-nums leading-tight">{formatRs(d.total)}</p>
      <div className="mt-1">
        <ChangeArrow value={d.change} />
        <span className="text-[11px] text-slate-400 ml-1">vs last month</span>
      </div>

      <div className="mt-4 h-[46px]" aria-label="Gas spend trend rising">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={d.trend}>
            <defs>
              <linearGradient id="gasGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D97706" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#D97706" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke="#D97706"
              strokeWidth={2}
              fill="url(#gasGrad)"
              dot={false}
              activeDot={{ r: 3, fill: '#D97706', strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// ─── Tax Bridge Cards ───

function VatCard() {
  const t = taxBridge
  return (
    <div className="bg-[#F8FAFF] rounded-[20px] border border-[#DDE6F7] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl" aria-hidden="true">🧾</span>
        <h3 className="text-[15px] font-bold text-slate-800">VAT input credit (recoverable)</h3>
      </div>
      <p className="text-[28px] font-bold text-[#2F6BED] tabular-nums leading-tight">{formatRs(t.vatInputCredit)}</p>
      <p className="text-[12px] text-slate-500 mt-1">13% VAT on {formatRs(t.vatPaidPurchases)} of VAT-paid purchases</p>

      <div className="mt-5 bg-[#EAF0FE] rounded-xl p-3.5 flex items-start gap-2.5">
        <ArrowDownRight className="w-4 h-4 text-[#2F6BED] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[12px] text-[#2F6BED] font-medium leading-relaxed">
          Subtract this from the VAT you collected to get your Net VAT payable to IRD — it's money back, not a cost.
        </p>
      </div>
    </div>
  )
}

function ServiceChargeCard() {
  const t = taxBridge
  const staffAmount = Math.round(t.serviceChargeCollected * t.staffSharePct / 100)
  const mgmtAmount = Math.round(t.serviceChargeCollected * t.mgmtSharePct / 100)

  return (
    <div className="bg-[#F8FAFF] rounded-[20px] border border-[#DDE6F7] shadow-[0_6px_18px_rgba(16,24,40,.05)] p-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl" aria-hidden="true">💰</span>
        <h3 className="text-[15px] font-bold text-slate-800">Service charge → staff payout</h3>
      </div>
      <p className="text-[13px] text-slate-600 mb-3">10% service charge collected: <span className="font-bold text-slate-900 tabular-nums">{formatRs(t.serviceChargeCollected)}</span></p>

      {/* Split bar */}
      <div className="h-6 rounded-full overflow-hidden flex bg-slate-100" aria-label={`Staff ${t.staffSharePct}%, Management ${t.mgmtSharePct}%`}>
        <AnimatedBar width={t.staffSharePct} color="bg-emerald-500" />
        <AnimatedBar width={t.mgmtSharePct} color="bg-slate-400" delay={200} />
      </div>
      <div className="flex justify-between mt-3 text-[11px]">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="font-semibold text-slate-700">Staff {t.staffSharePct}%</span>
          <span className="text-slate-400 tabular-nums">{formatRs(staffAmount)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-slate-400" />
          <span className="font-semibold text-slate-700">Mgmt {t.mgmtSharePct}%</span>
          <span className="text-slate-400 tabular-nums">{formatRs(mgmtAmount)}</span>
        </div>
      </div>

      <div className="mt-5 bg-emerald-50 rounded-xl p-3.5 flex items-start gap-2.5 border border-emerald-100">
        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[12px] text-emerald-700 font-medium leading-relaxed">
          The staff share is a real labour cost (part of your 26%). Service charge itself is revenue — not a tax.
        </p>
      </div>
    </div>
  )
}

// ─── Page ───

export default function ExpenseAnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#EEF1F7]" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* ── Top Bar ── */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#ECEFF5] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-slate-500 hover:text-slate-900">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Dashboard
            </Link>
          </Button>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2F6BED] to-indigo-600 flex items-center justify-center font-bold text-white shadow-sm shadow-blue-500/20 text-sm">
              R
            </div>
            <div>
              <h1 className="text-[16px] font-bold text-slate-900 leading-tight">Expense Analytics</h1>
              <p className="text-[11px] text-slate-500 leading-tight">Where your money goes</p>
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          <Button variant="outline" className="h-9 gap-2 text-slate-600 font-medium text-[13px] rounded-full border-slate-200 px-4">
            <CalendarIcon className="h-4 w-4" />
            February 2026
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </Button>
          <Button variant="outline" className="h-9 gap-2 text-slate-600 font-medium text-[13px] rounded-full border-slate-200 px-4">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="max-w-[1240px] mx-auto px-6 py-8 space-y-10">

        {/* 0 ─ Overall Expenses & Cash Flow (From Income vs Expense) */}
        <section>
          <SectionHeader title="Expenses & Cash Flow" subtitle="High-level breakdown of all expenses" />
          <div className="mt-4">
            <ExpenseOverview />
          </div>
        </section>

        {/* 1 ─ Cost Health */}
        <section>
          <SectionHeader title="Cost health" subtitle="Each cost as a share of revenue, against a target" />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-4">
            {costRatios.map((r, i) => <CostHealthCard key={r.id} data={r} index={i} />)}
          </div>
        </section>

        {/* 2 ─ Spend Overview */}
        <section>
          <SectionHeader title="Spend overview" subtitle="How your money was split this month" />
          <div className="mt-4">
            <SpendOverviewCard />
          </div>
        </section>

        {/* 3 ─ Where the money goes */}
        <section>
          <SectionHeader title="Where the money goes" subtitle="Category breakdown and top vendor concentration" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5 mt-4">
            <SpendByCategoryCard />
            <TopSuppliersCard />
          </div>
        </section>

        {/* 4 ─ Budget vs Actual */}
        <section>
          <SectionHeader title="Budget vs actual" subtitle="How each category tracked against your monthly plan" />
          <div className="mt-4">
            <BudgetTable />
          </div>
        </section>

        {/* 5 ─ Where money quietly leaks */}
        <section>
          <SectionHeader title="Where money quietly leaks" subtitle="Costs most shops never track" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
            <DeliveryCard />
            <WastageCard />
            <GasCard />
          </div>
        </section>

        {/* 6 ─ Connects to your tax dashboard */}
        <section>
          <SectionHeader title="Connects to your tax dashboard" subtitle="Two expense items that change what you owe" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
            <VatCard />
            <ServiceChargeCard />
          </div>
        </section>

        {/* 7 ─ Footer */}
        <footer className="pt-4 pb-8 text-center">
          <p className="text-[11px] text-slate-400 max-w-lg mx-auto leading-relaxed">
            Figures are illustrative. Targets are F&B rules of thumb — adjust them for your specific business. 
            Please confirm tax treatment with a qualified accountant before filing.
          </p>
        </footer>

      </main>
    </div>
  )
}
