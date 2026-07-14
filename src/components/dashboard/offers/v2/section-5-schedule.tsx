import React, { useState } from "react"
import { OfferState } from "@/lib/offerBuilder"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

const FESTIVALS = [
  { id: 'Dashain', emoji: '🪁', label: 'Dashain' },
  { id: 'Tihar', emoji: '🪔', label: 'Tihar' },
  { id: 'Teej', emoji: '💃', label: 'Teej' },
  { id: 'New Year BS', emoji: '🇳🇵', label: 'New Year BS' },
  { id: 'Holi', emoji: '🎨', label: 'Holi' },
  { id: 'Eid', emoji: '🌙', label: 'Eid' },
  { id: 'Christmas', emoji: '🎄', label: 'Christmas' },
  { id: 'Valentines', emoji: '❤️', label: "Valentine's" },
]

const HOURS = [
  { id: 'all', label: 'All day' },
  { id: 'happy', label: 'Happy hour (2PM-5PM)' },
  { id: 'lunch', label: 'Lunch (11AM-2PM)' },
  { id: 'evening', label: 'Evening (6PM-10PM)' },
]

export function ScheduleSection({ state, updateState }: Props) {
  // Festival linking is opt-in. Default on only if this offer already has a
  // festival (e.g. the Festival template) — otherwise off, so sign-up / loyalty
  // / and every other offer type is NOT tied to a festival unless chosen.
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
    <div className="space-y-6">
      {/* Festival linking (optional) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <Label className="text-slate-700 font-medium">Link to a festival</Label>
            <p className="text-xs text-slate-500 mt-0.5">Optional — tie this offer to a seasonal event</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showFestivals}
            aria-label="Link to a festival"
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
            {FESTIVALS.map(fest => {
              const isSelected = state.festivals.includes(fest.id)
              return (
                <button
                  key={fest.id}
                  onClick={() => toggleFestival(fest.id)}
                  className={`
                    flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] border transition-all
                    ${isSelected ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'}
                  `}
                >
                  <span>{fest.emoji}</span>
                  {fest.label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      <div className="h-px w-full bg-slate-100" />

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-slate-700 font-medium">Start date</Label>
          <Input
            type="date"
            value={state.start}
            onChange={(e) => updateState({ start: e.target.value })}
            className="bg-slate-50 border-slate-200"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-slate-700 font-medium">End date</Label>
          <Input
            type="date"
            value={state.end}
            onChange={(e) => updateState({ end: e.target.value })}
            className="bg-slate-50 border-slate-200"
          />
        </div>
      </div>

      {/* Hours */}
      <div className="space-y-2">
        <Label className="text-slate-700 font-medium">Active hours</Label>
        <div className="flex flex-wrap gap-2">
          {HOURS.map(hour => (
            <button
              key={hour.id}
              onClick={() => updateState({ hours: hour.id })}
              className={`
                px-4 py-2 text-sm font-medium rounded-xl border transition-all
                ${state.hours === hour.id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'}
              `}
            >
              {hour.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
