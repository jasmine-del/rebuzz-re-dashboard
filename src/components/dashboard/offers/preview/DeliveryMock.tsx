import React from 'react'
import { OfferState } from '../types'
import { headline, generateCode } from '../copy'

interface Props {
  state: OfferState
}

export function DeliveryMock({ state }: Props) {
  const h = headline(state)
  const code = generateCode(state)
  const discountBadge = h ? h.charAt(0).toUpperCase() + h.slice(1) : 'Special offer'

  return (
    <div className="space-y-3">
      {/* Foodmandu listing */}
      <div>
        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Foodmandu</p>
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm">
          <div className="flex gap-3">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 shrink-0 flex items-center justify-center font-bold text-blue-600 text-lg">
              R
            </div>
            <div className="flex flex-col justify-between min-w-0">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Rebuzz Cafe</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">Cafe · Bakery · Beverages</p>
              </div>
              <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-800 border border-yellow-200 rounded px-2 py-0.5 text-[11px] font-bold w-fit">
                🏷️ {discountBadge}
              </span>
            </div>
          </div>
          {code && (
            <p className="text-[10px] text-slate-400 mt-2 font-mono">Code: {code}</p>
          )}
        </div>
      </div>

      {/* Pathao listing */}
      <div>
        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Pathao Food</p>
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm">
          <div className="flex gap-3 items-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-red-100 to-red-200 shrink-0 flex items-center justify-center font-bold text-red-600 text-base">
              R
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-slate-900">Rebuzz Cafe</h3>
              <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 rounded px-2 py-0.5 text-[11px] font-bold w-fit mt-1">
                {discountBadge}{code ? ` · ${code}` : ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
