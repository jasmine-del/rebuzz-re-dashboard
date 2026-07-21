'use client'

import React, { useState } from 'react'
import { Check, CalendarHeart, Users, UserPlus, UserMinus, Heart, Gift, Crown, Users2, TrendingUp } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { OfferState, SEGMENTS, FESTIVALS } from '../types'

const IconMap: Record<string, React.ElementType> = {
  Users, UserPlus, UserMinus, Heart, Gift, Crown, Users2, TrendingUp
}

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function StepWhoWhen({ state, updateState }: Props) {
  const [linkFestival, setLinkFestival] = useState(state.festivals.length > 0)
  const showFestivals = linkFestival || state.festivals.length > 0

  const toggleLink = () => {
    if (showFestivals) {
      setLinkFestival(false)
      updateState({ festivals: [] })
    } else {
      setLinkFestival(true)
    }
  }

  const toggleFestival = (id: string) => {
    if (state.festivals.includes(id)) {
      updateState({ festivals: state.festivals.filter(f => f !== id) })
    } else {
      updateState({ festivals: [...state.festivals, id] })
    }
  }

  return (
    <div className="space-y-8">
      {/* ── Audience segments ── */}
      <div className="space-y-3">
        <Label className="text-slate-700 font-medium">Who receives this offer?</Label>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {SEGMENTS.map((seg) => {
            const isSelected = state.segment === seg.id
            const Icon = IconMap[seg.iconName] || Users
            return (
              <button
                key={seg.id}
                id={`segment-${seg.id}`}
                onClick={() => updateState({ segment: seg.id })}
                className={`relative flex flex-col items-start p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50/60 shadow-sm'
                    : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-white" />
                  </div>
                )}
                {seg.tag && (
                  <Badge variant="secondary" className="absolute bottom-2 right-2 bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0 border-none">
                    {seg.tag}
                  </Badge>
                )}
                <div className="mb-2">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-blue-600' : 'text-slate-500'}`} />
                </div>
                <span className={`text-[12px] font-semibold leading-tight ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                  {seg.label}
                </span>
                <span className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                  {seg.count.toLocaleString('en-NP')} people
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="h-px w-full bg-slate-100" />

      {/* ── Date range ── */}
      <div className="space-y-3">
        <Label className="text-slate-700 font-medium">When does it run?</Label>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-[12px] text-slate-600">Start date</Label>
            <Input
              id="timing-start"
              type="date"
              value={state.start}
              onChange={(e) => updateState({ start: e.target.value })}
              className="bg-slate-50 border-slate-200"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-[12px] text-slate-600">End date</Label>
            <Input
              id="timing-end"
              type="date"
              value={state.end}
              onChange={(e) => updateState({ end: e.target.value })}
              className="bg-slate-50 border-slate-200"
            />
          </div>
        </div>
        <p className="text-[11px] text-slate-500">Leave both empty to run the offer indefinitely</p>
      </div>

      <div className="h-px w-full bg-slate-100" />

      {/* ── Festival tie-in ── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <Label className="text-slate-700 font-medium">Tie to a festival</Label>
            <p className="text-[11px] text-slate-500 mt-0.5">Optional — link this offer to a seasonal event</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showFestivals}
            aria-label="Tie to a festival"
            id="festival-toggle"
            onClick={toggleLink}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              showFestivals ? 'bg-blue-500' : 'bg-slate-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                showFestivals ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {showFestivals && (
          <div className="flex flex-wrap gap-2 animate-in fade-in slide-in-from-top-1">
            {FESTIVALS.map((fest) => {
              const isSelected = state.festivals.includes(fest.id)
              return (
                <button
                  key={fest.id}
                  id={`festival-${fest.id}`}
                  onClick={() => toggleFestival(fest.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] border transition-all ${
                    isSelected
                      ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {isSelected && <CalendarHeart className="w-3.5 h-3.5" />}
                  {fest.label}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
