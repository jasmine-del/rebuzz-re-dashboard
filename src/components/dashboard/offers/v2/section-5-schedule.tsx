import React from "react"
import { OfferState } from "@/lib/offerBuilder"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function ScheduleSection({ state, updateState }: Props) {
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

  const toggleFestival = (id: string) => {
    if (state.festivals.includes(id)) {
      updateState({ festivals: state.festivals.filter(f => f !== id) })
    } else {
      updateState({ festivals: [...state.festivals, id] })
    }
  }

  const hours = [
    { id: 'all', label: 'All day' },
    { id: 'happy', label: 'Happy hour (2PM-5PM)' },
    { id: 'lunch', label: 'Lunch (11AM-2PM)' },
    { id: 'evening', label: 'Evening (6PM-10PM)' },
  ]

  return (
    <div className="space-y-6">
      {/* Festivals */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-slate-700 font-medium">Link to a festival</Label>
          <div className="flex gap-1 bg-slate-100 p-0.5 rounded-lg text-[11px] font-medium text-slate-500">
            {['All', 'Nepali BS', 'Hindu', 'Intl'].map(tab => (
              <button key={tab} className={`px-2 py-1 rounded-md ${tab === 'All' ? 'bg-white text-slate-900 shadow-sm' : 'hover:text-slate-700'}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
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
          {hours.map(hour => (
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
