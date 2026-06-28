import React from "react"
import { OfferState, OFFER_TYPES, OfferType } from "@/lib/offerBuilder"
import { Check } from "lucide-react"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function DiscountSection({ state, updateState }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {OFFER_TYPES.map((type) => {
        const isSelected = state.offer === type.id
        return (
          <button
            key={type.id}
            onClick={() => updateState({ offer: type.id as OfferType })}
            className={`
              relative flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all
              ${isSelected 
                ? "border-blue-500 bg-blue-50/50 shadow-sm" 
                : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"}
            `}
          >
            {isSelected && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
            <span className="text-3xl mb-2">{type.emoji}</span>
            <span className={`text-[13px] font-medium leading-tight ${isSelected ? 'text-blue-900' : 'text-slate-700'}`}>
              {type.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
