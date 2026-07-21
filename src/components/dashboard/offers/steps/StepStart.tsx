'use client'

import React from 'react'
import { Sparkles, Plus, PartyPopper, UserMinus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TEMPLATES, INITIAL_STATE, OfferState } from '../types'

interface Props {
  updateState: (updates: Partial<OfferState>) => void
  goStep: (n: 1 | 2 | 3 | 4) => void
}

export function StepStart({ updateState, goStep }: Props) {
  const applyTemplate = (preset: Partial<OfferState>) => {
    updateState({ ...INITIAL_STATE, ...preset })
    goStep(2)
  }

  return (
    <div className="space-y-8">
      {/* Smart suggestions */}
      <div className="rounded-2xl bg-gradient-to-br from-violet-50 to-purple-50 border border-purple-100 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-purple-500" />
          <h3 className="text-sm font-semibold text-purple-900">Suggested for you</h3>
        </div>
        <div className="space-y-3">
          {/* Festival suggestion */}
          <div className="flex items-center justify-between gap-4 bg-white rounded-xl p-3 border border-purple-100 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                <PartyPopper className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-slate-800">Dashain is in 12 days</p>
                <p className="text-[11px] text-slate-500">Set up a seasonal offer for the festival</p>
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                applyTemplate({
                  template: 'festival',
                  offer: 'percent',
                  value: '15',
                  scope: 'all',
                  segment: 'all',
                  usageLimit: 'unlimited',
                  festivals: ['Dashain'],
                  channels: ['viber', 'whatsapp', 'qr'],
                })
              }
              className="shrink-0 text-purple-600 hover:text-purple-800 hover:bg-purple-50 font-semibold text-[12px]"
            >
              Set up
            </Button>
          </div>

          {/* Lapsed regulars suggestion */}
          <div className="flex items-center justify-between gap-4 bg-white rounded-xl p-3 border border-purple-100 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                <UserMinus className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-slate-800">38 regulars haven't visited lately</p>
                <p className="text-[11px] text-slate-500">A small offer can bring them back</p>
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                applyTemplate({
                  template: 'lapsed',
                  offer: 'percent',
                  value: '10',
                  scope: 'all',
                  segment: 'lapsed',
                  usageLimit: 'once',
                  channels: ['whatsapp', 'sms'],
                })
              }
              className="shrink-0 text-purple-600 hover:text-purple-800 hover:bg-purple-50 font-semibold text-[12px]"
            >
              Set up
            </Button>
          </div>
        </div>
      </div>

      {/* Template grid */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-sm font-semibold text-slate-700">Start from a ready-made offer</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              id={`template-${tpl.id}`}
              onClick={() => applyTemplate(tpl.preset)}
              className="flex flex-col items-start p-4 text-left rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50/50 hover:border-blue-400 hover:shadow-md hover:shadow-blue-500/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="text-2xl mb-2.5">{tpl.emoji}</span>
              <span className="font-semibold text-[13px] text-slate-900 leading-tight mb-0.5">{tpl.title}</span>
              <span className="text-[11px] text-slate-500 leading-tight">{tpl.desc}</span>
            </button>
          ))}

          {/* Start from scratch */}
          <button
            id="template-scratch"
            onClick={() => {
              updateState(INITIAL_STATE)
              goStep(2)
            }}
            className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-slate-300 hover:border-blue-400 hover:bg-slate-50 hover:-translate-y-0.5 text-slate-500 hover:text-blue-500 transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center mb-2">
              <Plus className="w-4 h-4" />
            </div>
            <span className="font-semibold text-[13px] leading-tight mb-0.5">Start custom</span>
            <span className="text-[11px] leading-tight">From scratch</span>
          </button>
        </div>
      </div>
    </div>
  )
}
