"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  festivals,
  getUpcomingFestivals,
  type CalendarSystem,
  type OfferFormState,
} from "@/lib/offers-data"
import { cn } from "@/lib/utils"
import { Plus, X, Sparkles } from "lucide-react"

interface OfferFestivalTargetingProps {
  state: OfferFormState
  onChange: (updates: Partial<OfferFormState>) => void
}

export function OfferFestivalTargeting({ state, onChange }: OfferFestivalTargetingProps) {
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [customName, setCustomName] = useState("")
  const [customDate, setCustomDate] = useState("")
  const [customSystem, setCustomSystem] = useState<CalendarSystem>("ad_international")

  const upcoming = getUpcomingFestivals(1)[0]

  const filteredFestivals = festivals.filter(
    (f) => state.calendarFilter === "all" || f.calendarSystem === state.calendarFilter
  )

  const toggleFestival = (id: string) => {
    if (state.selectedFestivals.includes(id)) {
      onChange({ selectedFestivals: state.selectedFestivals.filter((f) => f !== id) })
    } else {
      onChange({ selectedFestivals: [...state.selectedFestivals, id] })
    }
  }

  const addCustomFestival = () => {
    if (!customName || !customDate) return
    onChange({
      customFestivals: [...state.customFestivals, { name: customName, date: customDate, calendarSystem: customSystem }],
    })
    setCustomName("")
    setCustomDate("")
    setShowCustomForm(false)
  }

  const removeCustomFestival = (idx: number) => {
    onChange({ customFestivals: state.customFestivals.filter((_, i) => i !== idx) })
  }

  const calendarFilterLabel: Record<CalendarSystem, string> = {
    all: "All Calendars",
    nepali_bs: "Nepali BS",
    hindu: "Hindu",
    ad_international: "AD International",
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Calendar & Festival Targeting</h3>
        <p className="text-sm text-slate-500 mt-0.5">Link your offer to festivals and holidays</p>
      </div>

      {/* Auto-suggestion banner */}
      {upcoming && (
        <div
          className="flex items-center gap-3 p-4 rounded-xl border-2 transition-all"
          style={{
            borderColor: `${upcoming.color}40`,
            backgroundColor: upcoming.bgColor,
          }}
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-lg text-xl"
            style={{ backgroundColor: `${upcoming.color}15` }}
          >
            <Sparkles className="h-5 w-5" style={{ color: upcoming.color }} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-700">
              {upcoming.emoji} {upcoming.name} is coming up!
            </p>
            <p className="text-xs text-slate-500">
              In {upcoming.daysUntil} days — consider a festival-themed offer
            </p>
          </div>
          <button
            onClick={() => {
              if (!state.selectedFestivals.includes(upcoming.id)) {
                toggleFestival(upcoming.id)
              }
            }}
            className="text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
            style={{
              backgroundColor: state.selectedFestivals.includes(upcoming.id) ? upcoming.color : `${upcoming.color}15`,
              color: state.selectedFestivals.includes(upcoming.id) ? "white" : upcoming.color,
            }}
          >
            {state.selectedFestivals.includes(upcoming.id) ? "Added ✓" : "+ Add"}
          </button>
        </div>
      )}

      {/* Calendar system filter */}
      <div className="flex flex-wrap gap-2">
        {(["all", "nepali_bs", "hindu", "ad_international"] as CalendarSystem[]).map((sys) => (
          <button
            key={sys}
            onClick={() => onChange({ calendarFilter: sys })}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
              state.calendarFilter === sys
                ? "bg-slate-900 text-white border-slate-900 shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            )}
          >
            {calendarFilterLabel[sys]}
          </button>
        ))}
      </div>

      {/* Festival chips */}
      <div className="flex flex-wrap gap-2">
        {filteredFestivals.map((festival) => {
          const isSelected = state.selectedFestivals.includes(festival.id)
          return (
            <button
              key={festival.id}
              onClick={() => toggleFestival(festival.id)}
              className={cn(
                "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border-2",
                isSelected ? "text-white shadow-md" : "hover:shadow-sm"
              )}
              style={
                isSelected
                  ? { backgroundColor: festival.color, borderColor: festival.color }
                  : { borderColor: `${festival.color}40`, backgroundColor: festival.bgColor, color: festival.color }
              }
            >
              <span>{festival.emoji}</span>
              {festival.name}
              {isSelected && <span className="ml-1 text-xs">✕</span>}
            </button>
          )
        })}

        {/* Custom festivals */}
        {state.customFestivals.map((cf, idx) => (
          <span
            key={`custom-${idx}`}
            className="inline-flex items-center gap-1.5 bg-slate-700 text-white px-4 py-2 rounded-full text-sm font-medium"
          >
            🎊 {cf.name}
            <button onClick={() => removeCustomFestival(idx)} className="hover:text-red-300">
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}

        {/* Add custom button */}
        <button
          onClick={() => setShowCustomForm(!showCustomForm)}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium border-2 border-dashed border-slate-300 text-slate-500 hover:border-slate-400 hover:text-slate-600 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Custom
        </button>
      </div>

      {/* Custom festival form */}
      {showCustomForm && (
        <div className="flex flex-wrap items-end gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1.5 flex-1 min-w-[140px]">
            <Label className="text-xs">Festival Name</Label>
            <Input
              placeholder="e.g. Chhath Puja"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="h-9"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Date</Label>
            <Input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="h-9"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Calendar</Label>
            <Select value={customSystem} onValueChange={(v) => setCustomSystem(v as CalendarSystem)}>
              <SelectTrigger className="h-9 w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nepali_bs">Nepali BS</SelectItem>
                <SelectItem value="hindu">Hindu</SelectItem>
                <SelectItem value="ad_international">AD International</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={addCustomFestival} className="h-9 bg-blue-600 hover:bg-blue-700">
              Add
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setShowCustomForm(false)} className="h-9">
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
