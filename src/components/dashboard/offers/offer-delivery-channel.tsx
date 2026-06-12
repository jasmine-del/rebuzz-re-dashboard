"use client"

import { deliveryChannels, type OfferFormState } from "@/lib/offers-data"
import { cn } from "@/lib/utils"

interface OfferDeliveryChannelProps {
  state: OfferFormState
  onChange: (updates: Partial<OfferFormState>) => void
}

export function OfferDeliveryChannel({ state, onChange }: OfferDeliveryChannelProps) {
  const toggleChannel = (id: string) => {
    if (state.selectedChannels.includes(id)) {
      onChange({ selectedChannels: state.selectedChannels.filter((c) => c !== id) })
    } else {
      onChange({ selectedChannels: [...state.selectedChannels, id] })
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Delivery Channel</h3>
        <p className="text-sm text-slate-500 mt-0.5">How should this offer reach your customers?</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {deliveryChannels.map((channel) => {
          const isSelected = state.selectedChannels.includes(channel.id)
          return (
            <button
              key={channel.id}
              onClick={() => toggleChannel(channel.id)}
              className={cn(
                "group relative flex flex-col items-center text-center p-5 rounded-xl border-2 transition-all duration-300",
                isSelected
                  ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/10"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5"
              )}
            >
              {/* Toggle indicator */}
              <div
                className={cn(
                  "absolute top-2.5 right-2.5 w-5 h-5 rounded-full border-2 transition-all duration-200 flex items-center justify-center",
                  isSelected
                    ? "bg-blue-600 border-blue-600"
                    : "border-slate-300 group-hover:border-slate-400"
                )}
              >
                {isSelected && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="animate-in zoom-in-50 duration-150">
                    <path d="M8.5 2.5L3.8 7.5L1.5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>

              {/* Icon */}
              <div className={cn(
                "text-2xl mb-2.5 transition-transform duration-300",
                isSelected && "scale-110"
              )}>
                {channel.icon}
              </div>

              {/* Label */}
              <span className={cn(
                "text-sm font-semibold mb-1 transition-colors",
                isSelected ? "text-blue-700" : "text-slate-700"
              )}>
                {channel.label}
              </span>

              {/* Description */}
              <span className="text-[11px] text-slate-400 leading-tight">
                {channel.description}
              </span>
            </button>
          )
        })}
      </div>

      {state.selectedChannels.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-blue-600">{state.selectedChannels.length}</span>
          channel{state.selectedChannels.length > 1 ? "s" : ""} selected
          <span className="text-slate-300">•</span>
          {state.selectedChannels.map((id) => {
            const ch = deliveryChannels.find((c) => c.id === id)
            return ch?.icon
          }).join("  ")}
        </div>
      )}
    </div>
  )
}
