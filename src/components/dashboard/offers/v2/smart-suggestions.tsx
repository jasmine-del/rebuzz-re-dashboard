import React, { useState } from "react"
import { OfferState, TEMPLATES } from "@/lib/offerBuilder"
import { Sparkles, PartyPopper, UserMinus, X } from "lucide-react"

interface Props {
  updateState: (updates: Partial<OfferState>) => void
}

export function SmartSuggestions({ updateState }: Props) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className="bg-gradient-to-br from-[#F5F3FF] to-[#FAF5FF] rounded-2xl p-5 border border-purple-100 relative">
      <button 
        onClick={() => setVisible(false)}
        className="absolute top-4 right-4 text-purple-400 hover:text-purple-600 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
      
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-purple-500" />
        <h3 className="text-sm font-semibold text-purple-900">Smart suggestions</h3>
      </div>
      <div className="space-y-3">
        <div className="bg-white rounded-xl p-3 border border-purple-100 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
              <PartyPopper className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-slate-800">Dashain is in 12 days</p>
              <p className="text-[10px] text-slate-500">Set up a festival offer</p>
            </div>
          </div>
          <button 
            onClick={() => updateState(TEMPLATES.festival)}
            className="text-[11px] font-bold text-purple-600 hover:text-purple-800 px-3 py-1.5 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors"
          >
            Apply
          </button>
        </div>
        <div className="bg-white rounded-xl p-3 border border-purple-100 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
              <UserMinus className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-slate-800">38 regulars haven't visited</p>
              <p className="text-[10px] text-slate-500">Send them a hello</p>
            </div>
          </div>
          <button 
            onClick={() => updateState(TEMPLATES.loyalty)}
            className="text-[11px] font-bold text-purple-600 hover:text-purple-800 px-3 py-1.5 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
