'use client'

import React, { useState } from 'react'
import { Check, MessageCircle, MessageSquare, QrCode, Smartphone, Bell, Link, Mail, CheckCircle2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { OfferState, CHANNELS } from '../types'
import { generateCode, shareSummary } from '../copy'

const IconMap: Record<string, React.ElementType> = {
  MessageCircle, MessageSquare, QrCode, Smartphone, Bell, Link, Mail
}

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function StepShare({ state, updateState }: Props) {
  const [published, setPublished] = useState(false)
  const [channelError, setChannelError] = useState(false)

  const code = generateCode(state)
  const summary = shareSummary(state)

  const toggleChannel = (id: string) => {
    setChannelError(false)
    if (state.channels.includes(id)) {
      updateState({ channels: state.channels.filter(c => c !== id) })
    } else {
      updateState({ channels: [...state.channels, id] })
    }
  }

  const handlePublish = () => {
    if (state.channels.length === 0) {
      setChannelError(true)
      return
    }
    setPublished(true)
  }

  if (published) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-1">Your offer is live!</h3>
          <p className="text-sm text-slate-600 max-w-xs">
            Customers on {state.channels.length} channel{state.channels.length !== 1 ? 's' : ''} will see your offer now.
          </p>
        </div>
        <Button
          variant="outline"
          className="border-slate-200 text-slate-700 hover:bg-slate-50"
          onClick={() => setPublished(false)}
        >
          Edit offer
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* ── Channel selector ── */}
      <div className="space-y-3">
        <Label className="text-slate-700 font-medium">How do customers hear about it?</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {CHANNELS.map((ch) => {
            const isSelected = state.channels.includes(ch.id)
            const Icon = IconMap[ch.iconName] || Mail
            return (
              <button
                key={ch.id}
                id={`channel-${ch.id}`}
                onClick={() => toggleChannel(ch.id)}
                className={`relative flex flex-col items-start p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50/60 shadow-sm ring-1 ring-blue-500/30'
                    : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                } ${ch.dimmed && !isSelected ? 'opacity-60' : ''}`}
              >
                {ch.tag && (
                  <Badge variant="secondary" className="absolute top-2 right-2 bg-amber-100 text-amber-700 text-[10px] px-1.5 py-0 border-none font-semibold">
                    {ch.tag}
                  </Badge>
                )}
                <div className="mb-2 mt-1">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-blue-600' : 'text-slate-500'}`} />
                </div>
                <span className={`text-[13px] font-semibold leading-tight ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                  {ch.label}
                </span>
                {ch.note && (
                  <span className="text-[10px] text-slate-400 mt-0.5">{ch.note}</span>
                )}
              </button>
            )
          })}
        </div>
        {channelError && (
          <p className="text-sm text-red-600 font-medium">Please select at least one channel before publishing.</p>
        )}
        <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
          <span className="font-semibold text-slate-700">Tip:</span> In Nepal, Viber, WhatsApp, and in-store QR get the most redemptions.
        </p>
      </div>

      {/* ── Promo code ── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-slate-700 font-medium">Offer code</Label>
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
            <button
              id="promo-auto"
              onClick={() => updateState({ promoMode: 'auto', promoCustom: '' })}
              className={`px-3 py-1 text-[12px] font-medium rounded-md transition-all ${
                state.promoMode === 'auto' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Auto
            </button>
            <button
              id="promo-custom"
              onClick={() => updateState({ promoMode: 'custom' })}
              className={`px-3 py-1 text-[12px] font-medium rounded-md transition-all ${
                state.promoMode === 'custom' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Custom
            </button>
          </div>
        </div>

        {state.promoMode === 'auto' ? (
          <div className="relative max-w-xs">
            <Input
              readOnly
              value={code}
              className="bg-slate-100 border-slate-200 text-slate-600 font-mono tracking-widest text-lg"
            />
            <p className="text-[11px] text-slate-500 mt-1.5">Derived from your offer details — updates automatically</p>
          </div>
        ) : (
          <div className="max-w-xs">
            <Input
              id="promo-code-input"
              placeholder="E.G. DASHAIN20"
              value={state.promoCustom}
              onChange={(e) => updateState({ promoCustom: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') })}
              className="bg-slate-50 border-slate-200 font-mono tracking-widest uppercase text-lg"
            />
            <p className="text-[11px] text-slate-500 mt-1.5">Letters and numbers only</p>
          </div>
        )}
      </div>

      {/* ── Offer summary ── */}
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
        <p className="text-[12px] font-semibold text-slate-600 uppercase tracking-wider mb-2">Offer summary</p>
        <p className="text-sm text-slate-700 leading-relaxed">{summary}</p>
      </div>

      {/* ── Publish ── */}
      <div className="pt-2">
        <Button
          id="publish-offer"
          onClick={handlePublish}
          className="bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 px-8 h-11 text-[15px] font-semibold"
        >
          Publish offer
        </Button>
        <p className="text-[11px] text-slate-500 mt-2">You can pause or edit this offer at any time</p>
      </div>
    </div>
  )
}
