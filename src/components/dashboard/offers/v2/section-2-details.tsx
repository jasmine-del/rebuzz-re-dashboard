import React from "react"
import { OfferState, NEEDS_VALUE, currentCode, autoCode } from "@/lib/offerBuilder"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function DetailsSection({ state, updateState }: Props) {
  const needsValue = state.offer ? NEEDS_VALUE.includes(state.offer) : false

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label className="text-slate-700 font-medium">Offer name</Label>
        <Input 
          placeholder="e.g. Dashain 20% Off" 
          value={state.name}
          onChange={(e) => updateState({ name: e.target.value })}
          className="bg-slate-50 border-slate-200"
        />
        <p className="text-[11px] text-slate-500">Customers won't see this</p>
      </div>

      {needsValue && (
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">
              {state.offer === 'percent' ? 'Discount %' : state.offer === 'rupees' ? 'Discount Rs' : 'Value'}
            </Label>
            <Input 
              type="number"
              placeholder="0"
              value={state.value}
              onChange={(e) => updateState({ value: e.target.value })}
              className="bg-slate-50 border-slate-200 tabular-nums"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">Max cap (Rs)</Label>
            <Input 
              type="number"
              placeholder="e.g. 500"
              value={state.maxCap}
              onChange={(e) => updateState({ maxCap: e.target.value })}
              className="bg-slate-50 border-slate-200 tabular-nums"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-slate-700 font-medium">Min order (Rs)</Label>
            <Input 
              type="number"
              placeholder="0"
              value={state.minOrder}
              onChange={(e) => updateState({ minOrder: e.target.value })}
              className="bg-slate-50 border-slate-200 tabular-nums"
            />
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-slate-700 font-medium">Promo code</Label>
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
            <button
              onClick={() => updateState({ promoMode: 'auto' })}
              className={`px-3 py-1 text-[12px] font-medium rounded-md transition-all ${state.promoMode === 'auto' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Auto
            </button>
            <button
              onClick={() => updateState({ promoMode: 'custom' })}
              className={`px-3 py-1 text-[12px] font-medium rounded-md transition-all ${state.promoMode === 'custom' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Custom
            </button>
          </div>
        </div>
        {state.promoMode === 'auto' ? (
          <Input 
            readOnly
            value={autoCode(state)}
            className="bg-slate-100 border-slate-200 text-slate-500 font-mono tracking-wider"
          />
        ) : (
          <Input 
            placeholder="ENTER CODE"
            value={state.promoCustom}
            onChange={(e) => updateState({ promoCustom: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') })}
            className="bg-slate-50 border-slate-200 font-mono tracking-wider uppercase"
          />
        )}
      </div>

      <div className="space-y-3">
        <Label className="text-slate-700 font-medium">Uses per customer</Label>
        <div className="flex gap-2">
          {['unlimited', 'once', 'custom'].map((useType) => (
            <button
              key={useType}
              onClick={() => updateState({ uses: useType as any })}
              className={`
                px-4 py-2 text-sm font-medium rounded-xl border transition-all
                ${state.uses === useType 
                  ? 'border-blue-500 bg-blue-50 text-blue-700' 
                  : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'}
              `}
            >
              {useType === 'unlimited' ? 'Unlimited' : useType === 'once' ? 'Once only' : 'Set limit'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
