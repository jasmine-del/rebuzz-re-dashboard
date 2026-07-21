import React from "react"
import { OfferState, SEGMENTS } from "@/lib/offerBuilder"
import { Search, Check, Users, UserPlus, UserMinus, Heart, Gift, Crown, Users2, TrendingUp } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

const IconMap: Record<string, React.ElementType> = {
  Users, UserPlus, UserMinus, Heart, Gift, Crown, Users2, TrendingUp
}

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function AudienceSection({ state, updateState }: Props) {
  const toggleTrigger = (id: string) => {
    if (state.triggers.includes(id)) {
      updateState({ triggers: state.triggers.filter((t) => t !== id) })
    } else {
      updateState({ triggers: [...state.triggers, id] })
    }
  }

  const triggers = [
    { id: 'first', label: 'First order' },
    { id: 'noorder', label: "Hasn't ordered in a while" },
    { id: 'nth', label: 'Every Nth order' },
    { id: 'bday', label: 'On their birthday' },
  ]

  return (
    <div className="space-y-8">
      {/* 8 Customer Groups */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {SEGMENTS.map((seg: any) => {
          const isSelected = state.segment === seg.id
          const Icon = IconMap[seg.iconName] || Users
          return (
            <button
              key={seg.id}
              onClick={() => updateState({ segment: seg.id })}
              className={`
                relative flex flex-col items-start p-4 rounded-xl border transition-all text-left
                ${isSelected 
                  ? 'border-blue-500 bg-blue-50/50 shadow-sm' 
                  : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}
              `}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
              )}
              <div className="mb-2">
                <Icon className={`w-6 h-6 ${isSelected ? 'text-blue-600' : 'text-slate-500'}`} />
              </div>
              <span className={`text-[13px] font-semibold leading-tight ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                {seg.label}
              </span>
              <span className="text-[11px] text-slate-500 mt-0.5">
                {seg.count.toLocaleString()} people
              </span>
              {seg.tag && (
                <Badge variant="secondary" className="absolute bottom-2 right-2 bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0 border-none">
                  {seg.tag}
                </Badge>
              )}
            </button>
          )
        })}
      </div>

      {/* Auto-send triggers */}
      <div className="space-y-3">
        <Label className="text-slate-700 font-medium">Send automatically when…</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {triggers.map((trigger) => {
            const isSelected = state.triggers.includes(trigger.id)
            return (
              <button
                key={trigger.id}
                onClick={() => toggleTrigger(trigger.id)}
                className={`
                  flex items-center gap-3 p-3 rounded-xl border transition-all text-left
                  ${isSelected ? 'border-blue-500 bg-blue-50 text-blue-900' : 'border-slate-200 hover:bg-slate-50 text-slate-700'}
                `}
              >
                <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isSelected ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm font-medium">{trigger.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Specific customer search */}
      <div className="space-y-2">
        <Label className="text-slate-700 font-medium">Find a specific customer</Label>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search by name or phone..." 
            className="pl-9 bg-slate-50 border-slate-200"
          />
        </div>
      </div>
    </div>
  )
}
