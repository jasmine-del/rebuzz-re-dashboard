import React from "react"
import { OfferState } from "@/lib/offerBuilder"
import { Badge } from "@/components/ui/badge"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function ChannelsSection({ state, updateState }: Props) {
  const CHANNELS = [
    { id: 'whatsapp', emoji: '💬', label: 'WhatsApp', tag: 'Popular', priority: 1 },
    { id: 'viber', emoji: '💜', label: 'Viber', tag: 'Popular', priority: 1 },
    { id: 'qr', emoji: '📱', label: 'In-store QR', tag: 'Popular', priority: 1 },
    { id: 'sms', emoji: '📱', label: 'SMS Text', priority: 2 },
    { id: 'push', emoji: '🔔', label: 'App Push', priority: 2 },
    { id: 'link', emoji: '🔗', label: 'Shareable Link', priority: 2 },
    { id: 'email', emoji: '📧', label: 'Email', note: 'Lower opens for cafes', priority: 3, dimmed: true },
  ]

  const toggleChannel = (id: string) => {
    if (state.channels.includes(id)) {
      updateState({ channels: state.channels.filter(c => c !== id) })
    } else {
      updateState({ channels: [...state.channels, id] })
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {CHANNELS.map(ch => {
          const isSelected = state.channels.includes(ch.id)
          return (
            <button
              key={ch.id}
              onClick={() => toggleChannel(ch.id)}
              className={`
                relative flex flex-col items-start p-4 rounded-xl border transition-all text-left
                ${isSelected 
                  ? 'border-blue-500 bg-blue-50/50 shadow-sm ring-1 ring-blue-500' 
                  : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}
                ${ch.dimmed && !isSelected ? 'opacity-70' : ''}
              `}
            >
              {ch.tag && (
                <Badge variant="secondary" className="absolute top-2 right-2 bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0 border-none font-semibold">
                  {ch.tag}
                </Badge>
              )}
              <span className="text-2xl mb-2">{ch.emoji}</span>
              <span className={`text-[13px] font-semibold leading-tight ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                {ch.label}
              </span>
              {ch.note && (
                <span className="text-[10px] text-slate-400 mt-1">{ch.note}</span>
              )}
            </button>
          )
        })}
      </div>
      
      <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
        <span className="font-semibold text-slate-700">Tip:</span> In Nepal, WhatsApp, Viber and in-store QR get the most redemptions.
      </p>
    </div>
  )
}
