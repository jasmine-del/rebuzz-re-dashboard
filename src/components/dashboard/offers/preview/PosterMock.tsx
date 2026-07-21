import React from 'react'
import { OfferState } from '../types'
import { headline, generateCode, validityLine } from '../copy'

interface Props {
  state: OfferState
}

export function PosterMock({ state }: Props) {
  const h = headline(state)
  const code = generateCode(state)
  const validity = validityLine(state)
  const isFestival = state.festivals.length > 0

  // Festival: marigold gradient; default: blue
  const gradientFrom = isFestival ? '#D97706' : '#2F6BED'
  const gradientTo   = isFestival ? '#92400E' : '#1E40AF'
  const accentColor  = isFestival ? '#FDE68A' : '#FEF08A'

  return (
    <div
      className="w-full aspect-[210/297] rounded-xl overflow-hidden flex flex-col items-center justify-center text-center text-white p-6 relative"
      style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-4 left-4 w-16 h-16 rounded-full opacity-20 blur-xl" style={{ background: '#fff' }} />
      <div className="absolute bottom-8 right-6 w-24 h-24 rounded-full opacity-10 blur-2xl" style={{ background: '#fff' }} />

      {/* Logo mark */}
      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4 font-bold text-xl z-10">
        R
      </div>

      {/* Headline */}
      <p className="text-sm font-semibold opacity-80 uppercase tracking-widest mb-2 z-10">Rebuzz Cafe</p>
      <h1 className="text-3xl font-black leading-tight mb-3 z-10">
        {h ? h.charAt(0).toUpperCase() + h.slice(1) : 'Special Offer'}
      </h1>

      {/* Code block */}
      {code && (
        <div className="bg-white rounded-xl px-5 py-3 z-10 mt-2 mb-3 shadow-lg">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-0.5" style={{ color: gradientFrom }}>
            Use code at counter
          </p>
          <p className="text-2xl font-black font-mono tracking-widest" style={{ color: gradientFrom }}>
            {code}
          </p>
        </div>
      )}

      {/* Validity */}
      <p className="text-xs opacity-70 z-10 mt-2">{validity}</p>

      {isFestival && state.festivals[0] && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-semibold px-3 py-1 rounded-full z-10"
          style={{ background: accentColor, color: gradientFrom }}
        >
          {state.festivals[0]} Special
        </div>
      )}
    </div>
  )
}
