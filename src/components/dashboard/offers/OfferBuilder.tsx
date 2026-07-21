'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ArrowLeft, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OfferState, INITIAL_STATE } from './types'
import { StepStart }   from './steps/StepStart'
import { StepOffer }   from './steps/StepOffer'
import { StepWhoWhen } from './steps/StepWhoWhen'
import { StepShare }   from './steps/StepShare'
import { LivePreview } from './preview/LivePreview'

const STORAGE_KEY = 'rebuzz-offer-builder-v3'

const STEPS: { label: string; desc: string }[] = [
  { label: 'Start',       desc: 'Choose a template or begin from scratch' },
  { label: 'The offer',   desc: 'Set the discount type and amount'         },
  { label: 'Who & when',  desc: 'Choose your audience and timing'          },
  { label: 'Share',       desc: 'Pick channels and publish'                },
]

/** Returns true if the user can navigate to this step */
function canNavigateTo(target: number, current: number, state: OfferState): boolean {
  if (target === 1) return true                          // step 1 always accessible
  if (target > current) return false                     // can't skip ahead
  return true                                            // completed steps are tappable
}

/** Returns whether a step is considered "done" for progress indicator */
function isStepComplete(step: number, state: OfferState): boolean {
  switch (step) {
    case 1: return state.offer !== null || state.template !== null
    case 2: return !!state.offer
    case 3: return !!state.segment
    case 4: return state.channels.length > 0
    default: return false
  }
}

export function OfferBuilder() {
  const [state, setState] = useState<OfferState>(INITIAL_STATE)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setState(JSON.parse(saved))
    } catch {}
    setMounted(true)
  }, [])

  const updateState = useCallback((updates: Partial<OfferState>) => {
    setState((prev) => {
      const next = { ...prev, ...updates }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  const goStep = useCallback((n: 1 | 2 | 3 | 4) => {
    setState((prev) => {
      const next = { ...prev, step: n }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      return next
    })
    // Scroll to top of form on mobile
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  if (!mounted) return null

  const currentStep = state.step

  return (
    <div className="min-h-screen bg-[#EEF1F7] font-sans flex flex-col">
      {/* ── Top bar ── */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-[1280px] mx-auto px-5 py-3.5 flex items-center gap-5">
          {/* Back */}
          <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-slate-500 hover:text-slate-900 shrink-0">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </Link>
          </Button>

          <div className="h-5 w-px bg-slate-200 shrink-0" />

          {/* Title */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-sm shadow-blue-500/20 text-sm">
              R
            </div>
            <h1 className="text-[15px] font-bold text-slate-900 hidden sm:block">Create offer</h1>
          </div>

          {/* 4-step progress indicator */}
          <div className="flex items-center gap-1 flex-1 justify-center sm:justify-start ml-0 sm:ml-4 overflow-x-auto">
            {STEPS.map((s, i) => {
              const stepNum = (i + 1) as 1 | 2 | 3 | 4
              const isDone = isStepComplete(stepNum, state)
              const isActive = currentStep === stepNum
              const isPast = currentStep > stepNum
              const canNav = canNavigateTo(stepNum, currentStep, state)

              return (
                <React.Fragment key={stepNum}>
                  {i > 0 && (
                    <div className={`h-px w-6 sm:w-10 shrink-0 transition-colors ${isPast ? 'bg-blue-400' : 'bg-slate-200'}`} />
                  )}
                  <button
                    id={`step-${stepNum}`}
                    disabled={!canNav}
                    onClick={() => canNav && goStep(stepNum)}
                    title={s.label}
                    className={`flex items-center gap-1.5 shrink-0 rounded-full transition-all ${
                      canNav && !isActive ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    {/* Circle */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm shadow-blue-400/30'
                          : isPast && isDone
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isPast && isDone ? <Check className="w-3.5 h-3.5" /> : stepNum}
                    </div>
                    {/* Label — visible only on medium+ */}
                    <span
                      className={`hidden md:block text-[12px] font-semibold ${
                        isActive ? 'text-blue-700' : isPast ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    >
                      {s.label}
                    </span>
                  </button>
                </React.Fragment>
              )
            })}
          </div>
        </div>
      </header>

      {/* ── Main layout ── */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 pt-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">

          {/* Left — step form */}
          <div className="w-full min-w-0">
            {/* Step header card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
              <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  'bg-blue-600 text-white shadow-sm shadow-blue-400/30'
                }`}>
                  {currentStep}
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-slate-900 leading-tight">{STEPS[currentStep - 1].label}</h2>
                  <p className="text-[12px] text-slate-500 mt-0.5">{STEPS[currentStep - 1].desc}</p>
                </div>
              </div>

              <div className="p-6">
                {currentStep === 1 && (
                  <StepStart updateState={updateState} goStep={goStep} />
                )}
                {currentStep === 2 && (
                  <StepOffer state={state} updateState={updateState} />
                )}
                {currentStep === 3 && (
                  <StepWhoWhen state={state} updateState={updateState} />
                )}
                {currentStep === 4 && (
                  <StepShare state={state} updateState={updateState} />
                )}
              </div>
            </div>

            {/* Step navigation buttons */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                className="text-slate-500 hover:text-slate-700"
                onClick={() => currentStep > 1 && goStep((currentStep - 1) as 1 | 2 | 3 | 4)}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Back
              </Button>

              {currentStep < 4 && (
                <Button
                  id="next-step"
                  onClick={() => goStep((currentStep + 1) as 1 | 2 | 3 | 4)}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-400/20 px-6"
                >
                  Continue
                  <svg className="ml-1.5 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              )}
            </div>
          </div>

          {/* Right — sticky live preview */}
          <aside className="w-full lg:sticky lg:top-[76px]">
            <LivePreview state={state} />
          </aside>
        </div>
      </main>
    </div>
  )
}
