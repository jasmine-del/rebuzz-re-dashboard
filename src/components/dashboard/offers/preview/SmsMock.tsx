import React from 'react'
import { OfferState } from '../types'
import { headline, generateCode, validityLine } from '../copy'

interface Props {
  state: OfferState
}

export function SmsMock({ state }: Props) {
  const h = headline(state)
  const code = generateCode(state)
  const validity = validityLine(state)

  const text = [
    'REBUZZ:',
    h ? `${h.charAt(0).toUpperCase() + h.slice(1)}.` : 'Special offer waiting for you.',
    code ? `Use code ${code} at the counter.` : '',
    `${validity}.`,
    'T&C apply.',
  ].filter(Boolean).join(' ')

  return (
    <div className="space-y-3">
      {/* Phone chrome */}
      <div className="flex items-center justify-center">
        <div className="text-[11px] text-slate-400 bg-slate-100 rounded-full px-3 py-1">
          Text Message · Rebuzz Cafe
        </div>
      </div>

      {/* SMS bubble */}
      <div className="flex justify-start">
        <div className="bg-[#3B82F6] text-white p-3.5 rounded-2xl rounded-tl-sm text-[13px] leading-relaxed max-w-[90%] shadow-sm">
          {text || 'Your SMS preview will appear here.'}
        </div>
      </div>

      <p className="text-[11px] text-slate-400">{validity}</p>
    </div>
  )
}
