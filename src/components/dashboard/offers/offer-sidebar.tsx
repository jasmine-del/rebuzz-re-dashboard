"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  getOfferTypeById,
  audienceSegments,
  deliveryChannels,
  festivals,
  aiSuggestions,
  type OfferFormState,
  type OfferTypeId,
  type AISuggestion,
} from "@/lib/offers-data"
import { cn } from "@/lib/utils"
import {
  Save,
  CheckCircle2,
  Circle,
  Sparkles,
  Zap,
} from "lucide-react"

interface OfferSidebarProps {
  state: OfferFormState
  onChange: (updates: Partial<OfferFormState>) => void
}

export function OfferSidebar({ state, onChange }: OfferSidebarProps) {
  const activeType = getOfferTypeById(state.offerType)

  // Compute total estimated audience count
  const totalEstimated = state.selectedSegments.includes("all")
    ? audienceSegments.find((s) => s.id === "all")?.estimatedCount ?? 0
    : state.selectedSegments.reduce((sum, id) => {
        const seg = audienceSegments.find((s) => s.id === id)
        return sum + (seg?.estimatedCount ?? 0)
      }, 0)

  // Discount display
  const discountDisplay = () => {
    if (!state.discountValue && state.discountType !== "free_item") return "—"
    switch (state.discountType) {
      case "percentage": return `${state.discountValue}% OFF`
      case "flat": return `Rs. ${state.discountValue} OFF`
      case "free_item": return "FREE ITEM"
      case "points_multiplier": return `${state.discountValue}× POINTS`
    }
  }

  // Checklist items
  const checklist = [
    { label: "Offer type selected", done: !!state.offerType },
    { label: "Basic info complete", done: !!state.campaignName && (!!state.discountValue || state.discountType === "free_item") },
    { label: "Product targeting set", done: state.productScope !== "all" || !!state.offerType },
    { label: `Audience selected (${totalEstimated})`, done: state.selectedSegments.length > 0 },
    { label: "Schedule configured", done: !!state.startDate && !!state.endDate },
    { label: "Delivery channels chosen", done: state.selectedChannels.length > 0 },
  ]

  const completedCount = checklist.filter((c) => c.done).length

  // Filter AI suggestions based on context
  const relevantSuggestions = aiSuggestions
    .filter((s) => !state.offerType || s.offerType === state.offerType || Math.random() > 0.3)
    .slice(0, 3)

  const applySuggestion = (suggestion: AISuggestion) => {
    onChange({
      offerType: suggestion.offerType,
      campaignName: suggestion.title,
      discountValue: suggestion.discountValue > 0 ? String(suggestion.discountValue) : "",
    })
  }

  // Date display
  const formatDate = (d: string) => {
    if (!d) return "—"
    return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  return (
    <div className="space-y-5">
      {/* Live Preview Card */}
      <div className="rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/15 border border-blue-100">
        {/* Gradient Header */}
        <div className={cn(
          "bg-gradient-to-br p-5 text-white",
          activeType ? `${activeType.gradient}` : "from-blue-600 to-indigo-600"
        )}
          style={activeType ? {
            background: `linear-gradient(135deg, ${activeType.color}, ${activeType.color}dd)`
          } : undefined}
        >
          <div className="flex items-center justify-between mb-3">
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm text-[10px]">
              {activeType?.shortLabel ?? "Offer"}
            </Badge>
            <span className="text-[10px] font-mono text-white/60 uppercase tracking-widest">Rebuzz Rewards</span>
          </div>
          <h3 className="text-xl font-extrabold leading-tight mb-1">
            {state.campaignName || "Untitled Campaign"}
          </h3>
          <p className="text-sm text-white/80">
            {discountDisplay()} • {formatDate(state.startDate)} – {formatDate(state.endDate)}
          </p>
        </div>

        {/* Card Body */}
        <div className="bg-white p-5 space-y-4">
          {/* Promo Code */}
          <div className="w-full h-12 bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center">
            <span className="font-mono font-bold tracking-[0.2em] text-slate-400 text-sm">
              {state.promoCode || "PROMO-CODE"}
            </span>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-slate-50 rounded-lg">
              <p className="text-lg font-bold text-slate-800">{discountDisplay().split(" ")[0]}</p>
              <p className="text-[10px] text-slate-400">Discount</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-lg">
              <p className="text-lg font-bold text-slate-800">{totalEstimated}</p>
              <p className="text-[10px] text-slate-400">Customers</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-lg">
              <p className="text-lg font-bold text-slate-800">{state.selectedChannels.length}</p>
              <p className="text-[10px] text-slate-400">Channels</p>
            </div>
          </div>

          {/* Selected festivals */}
          {state.selectedFestivals.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {state.selectedFestivals.map((fid) => {
                const f = festivals.find((fe) => fe.id === fid)
                if (!f) return null
                return (
                  <span key={fid} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: f.bgColor, color: f.color }}>
                    {f.emoji} {f.name}
                  </span>
                )
              })}
            </div>
          )}

          {/* Delivery channel icons */}
          {state.selectedChannels.length > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-slate-400 mr-1">Via:</span>
              {state.selectedChannels.map((id) => {
                const ch = deliveryChannels.find((c) => c.id === id)
                return (
                  <span key={id} className="text-sm" title={ch?.label}>
                    {ch?.icon}
                  </span>
                )
              })}
            </div>
          )}

          {/* CTA button */}
          <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-11 text-sm font-semibold">
            Claim Offer Now
          </Button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 rounded-xl shadow-lg shadow-blue-500/20 font-semibold">
          <Save className="h-4 w-4 mr-2" />
          Publish Campaign
        </Button>
        <Button variant="outline" className="w-full h-10 rounded-xl text-slate-600">
          Save as Draft
        </Button>
      </div>

      {/* Summary Checklist */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-slate-800">Completion Status</h4>
          <span className={cn(
            "text-xs font-bold px-2 py-0.5 rounded-full",
            completedCount === checklist.length ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
          )}>
            {completedCount}/{checklist.length}
          </span>
        </div>
        <div className="space-y-2">
          {checklist.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              {item.done ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              ) : (
                <Circle className="h-4 w-4 text-slate-300 shrink-0" />
              )}
              <span className={cn(
                "text-xs",
                item.done ? "text-slate-600" : "text-slate-400"
              )}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${(completedCount / checklist.length) * 100}%`,
              background: completedCount === checklist.length
                ? "linear-gradient(90deg, #10b981, #059669)"
                : "linear-gradient(90deg, #3b82f6, #6366f1)"
            }}
          />
        </div>
      </div>

      {/* AI Suggestions Panel */}
      <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-xl border border-violet-200 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </div>
          <h4 className="text-sm font-semibold text-violet-900">AI Suggestions</h4>
        </div>
        <p className="text-[11px] text-violet-600/70">Based on your sales data & upcoming calendar</p>

        <div className="space-y-2">
          {relevantSuggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="bg-white rounded-lg p-3 border border-violet-100 hover:border-violet-300 transition-all duration-200 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-700 mb-0.5">{suggestion.title}</p>
                  <p className="text-[10px] text-slate-500 leading-relaxed">{suggestion.reason}</p>
                </div>
                <button
                  onClick={() => applySuggestion(suggestion)}
                  className="shrink-0 flex items-center gap-1 text-[10px] font-semibold text-violet-600 bg-violet-100 hover:bg-violet-200 px-2 py-1 rounded-full transition-colors"
                >
                  <Zap className="h-2.5 w-2.5" />
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
