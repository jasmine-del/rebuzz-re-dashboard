import React from 'react'
import { OfferState } from '../types'
import { offerLine, generateCode, validityLine } from '../copy'

interface Props {
  state: OfferState
}

export function MessageMock({ state }: Props) {
  const message = offerLine(state)
  const code = generateCode(state)
  const validity = validityLine(state)
  const isFestival = state.festivals.length > 0

  const avatarBg = isFestival ? '#D97706' : '#2F6BED'    // marigold if festival
  const bubbleBg = isFestival ? '#FEF3C7' : '#EFF6FF'
  const bubbleBorder = isFestival ? '#FDE68A' : '#BFDBFE'
  const bubbleText = isFestival ? '#78350F' : '#1E3A5F'
  const codeBg = isFestival ? '#FDE68A' : '#DBEAFE'
  const codeText = isFestival ? '#78350F' : '#1D4ED8'

  return (
    <div className="space-y-3">
      {/* Phone frame header */}
      <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
          style={{ background: avatarBg }}
        >
          R
        </div>
        <div>
          <p className="text-[13px] font-bold text-slate-900 leading-none">Rebuzz Cafe</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Business account</p>
        </div>
      </div>

      {/* Message bubble */}
      <div
        className="rounded-2xl rounded-tl-sm p-4 border text-sm leading-relaxed"
        style={{ background: bubbleBg, borderColor: bubbleBorder, color: bubbleText }}
      >
        {message || 'Your offer message will appear here as you fill in the details.'}
      </div>

      {/* Code pill */}
      {code && (
        <div
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold font-mono tracking-widest"
          style={{ background: codeBg, borderColor: bubbleBorder, color: codeText }}
        >
          CODE: {code}
        </div>
      )}

      {/* Validity */}
      <p className="text-[11px] text-slate-400">{validity}</p>
    </div>
  )
}
