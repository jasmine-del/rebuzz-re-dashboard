import React from "react"
import { Eye, CheckCircle2, Circle, PartyPopper, UserMinus, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OfferState, SectionId, isSectionComplete, estimateCost, currentCode, TEMPLATES, SEGMENTS, OFFER_TYPES } from "@/lib/offerBuilder"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
  openSection: string
  setOpenSection: (val: string) => void
}

export function Sidebar({ state, updateState, openSection, setOpenSection }: Props) {
  const sections: { id: SectionId; label: string }[] = [
    { id: 'offer', label: 'Choose discount type' },
    { id: 'basic', label: 'Offer details & code' },
    { id: 'product', label: 'Select items' },
    { id: 'audience', label: 'Target audience' },
    { id: 'schedule', label: 'Set schedule' },
    { id: 'channels', label: 'Delivery channels' },
  ]

  const completedCount = sections.filter(s => isSectionComplete(s.id, state)).length
  const code = currentCode(state)
  const estCost = estimateCost(state)

  const activeSegment = SEGMENTS.find(s => s.id === state.segment)
  const targetCount = activeSegment ? activeSegment.count : (state.triggers.length > 0 ? 'Auto' : 0)

  const activeOffer = OFFER_TYPES.find(o => o.id === state.offer)

  const handlePublish = () => {
    const incomplete = sections.find(s => !isSectionComplete(s.id, state))
    if (incomplete) {
      setOpenSection(incomplete.id)
      alert(`Finish the checklist first — ${6 - completedCount} left`) // fallback to alert if no toast provider
    } else {
      alert("Offer published!")
    }
  }

  return (
    <div className="space-y-6">
      
      {/* 1. Customer Preview Card */}
      <div className="bg-white rounded-2xl shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)] border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
          <Eye className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer preview</span>
        </div>
        <div className="p-5">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            {/* Coupon Header */}
            <div className="bg-gradient-to-br from-[#2F6BED] to-indigo-600 p-5 text-white text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full flex justify-between px-2 pt-2 opacity-30">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
                ))}
              </div>
              <div className="text-3xl mb-2 relative z-10">{activeOffer?.emoji || '🏷️'}</div>
              <h3 className="font-bold text-lg leading-tight relative z-10">
                {state.name || "Your Offer Name"}
              </h3>
            </div>
            
            {/* Coupon Body */}
            <div className="p-5 text-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white to-slate-50">
              <p className="text-[11px] text-slate-500 uppercase font-semibold tracking-widest mb-3">Use Promo Code</p>
              <div className="border-2 border-dashed border-slate-300 rounded-lg py-3 px-4 bg-white mb-6">
                <span className={`font-mono text-xl tracking-widest font-bold ${code ? 'text-slate-900' : 'text-slate-300'}`}>
                  {code || "CODEHERE"}
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 mb-6">
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Discount</span>
                  <span className="text-xs font-semibold text-slate-800">{state.value ? `${state.value}${state.offer === 'percent' ? '%' : ' Rs'}` : '-'}</span>
                </div>
                <div className="flex flex-col items-center border-x border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Reach</span>
                  <span className="text-xs font-semibold text-slate-800">{targetCount || '-'}</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Channels</span>
                  <span className="text-xs font-semibold text-slate-800">{state.channels.length || '-'}</span>
                </div>
              </div>

              <div className="w-full bg-slate-900 text-white rounded-xl py-3 font-medium text-sm flex flex-col cursor-default">
                <span>Claim Offer</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-2">preview only — not a button</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Estimated Cost */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
        <h3 className="text-sm font-semibold text-slate-800 mb-1">Estimated campaign cost</h3>
        {(!state.offer || (!state.segment && state.triggers.length === 0)) ? (
          <p className="text-sm text-slate-500 italic mt-2">Pick an offer & audience to estimate cost.</p>
        ) : (
          <div className="mt-2">
            <div className="text-2xl font-bold text-slate-900">≈ Rs {estCost.toLocaleString()}</div>
            <p className="text-[11px] text-slate-500 mt-1 leading-snug">
              if 1 in 10 of your {targetCount.toLocaleString()} targeted customers redeems · assumes ~Rs 400 avg order
            </p>
          </div>
        )}
      </div>

      {/* 3. Setup Checklist */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-800">Setup checklist</h3>
          <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{completedCount}/6</span>
        </div>
        <div className="space-y-1">
          {sections.map((sec) => {
            const isDone = isSectionComplete(sec.id, state)
            return (
              <button
                key={sec.id}
                onClick={() => setOpenSection(sec.id)}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left group"
              >
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 shrink-0 group-hover:text-slate-400 transition-colors" />
                )}
                <span className={`text-sm ${isDone ? 'text-slate-600' : 'text-slate-500'} font-medium`}>{sec.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 4. Actions */}
      <div className="flex flex-col gap-3">
        <Button 
          size="lg" 
          onClick={handlePublish}
          className="w-full bg-[#2F6BED] hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-500/20 text-[15px] h-12 font-semibold"
        >
          Publish offer
        </Button>
        <Button variant="ghost" className="w-full text-slate-500 hover:text-slate-700 h-10">
          Save as draft
        </Button>
      </div>

      {/* 5. Smart Suggestions */}
      <div className="bg-gradient-to-br from-[#F5F3FF] to-[#FAF5FF] rounded-2xl p-5 border border-purple-100">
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
                <p className="text-[10px] text-slate-500">Boost sales with a holiday promo</p>
              </div>
            </div>
            <button 
              onClick={() => updateState(TEMPLATES.dashain)}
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
                <p className="text-[12px] font-semibold text-slate-800">38 regulars slipping away</p>
                <p className="text-[10px] text-slate-500">Send a win-back offer</p>
              </div>
            </div>
            <button 
              onClick={() => updateState(TEMPLATES.winback)}
              className="text-[11px] font-bold text-purple-600 hover:text-purple-800 px-3 py-1.5 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
      
    </div>
  )
}
