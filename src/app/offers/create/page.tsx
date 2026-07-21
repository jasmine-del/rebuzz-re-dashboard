'use client'

import React, { useState } from 'react'
import { FormState, OfferDraft } from '@/components/offers/create/types'
import { CreateOfferForm } from '@/components/offers/create/CreateOfferForm'
import { CustomerPreview } from '@/components/offers/create/CustomerPreview'
import { Eye, Edit3, CheckCircle2 } from 'lucide-react'

export default function CreateOfferPage() {
  const [mobileView, setMobileView] = useState<'form' | 'preview'>('form')
  const [notification, setNotification] = useState<string | null>(null)

  const [form, setForm] = useState<FormState>({
    name: '',
    description: '',
    dealType: 'percent',
    percentOff: '15',
    rupeesOff: '',
    freeItem: '',
    customTitle: '',
    appliesTo: 'bill',
    appliesDetail: '',
    minSpend: '',
    perCustomerLimit: '',
    maxDiscount: '',
    combinable: false,
    occasion: null,
    startDate: '',
    endDate: '',
    days: [],
    timeStart: '',
    timeEnd: '',
    channels: ['dinein'],
    promoCode: '',
  })

  const buildPayload = (): OfferDraft => {
    const percentVal = parseFloat(form.percentOff)
    const rupeesVal = parseFloat(form.rupeesOff)
    const minSpendVal = parseFloat(form.minSpend)
    const limitVal = parseInt(form.perCustomerLimit, 10)
    const maxDiscVal = parseFloat(form.maxDiscount)

    return {
      name: form.name.trim(),
      description: form.description.trim(),
      deal: {
        type: form.dealType || 'percent',
        percentOff: isNaN(percentVal) ? null : percentVal,
        rupeesOffPaisa: isNaN(rupeesVal) ? null : Math.round(rupeesVal * 100),
        freeItem: form.freeItem.trim() || null,
        customTitle: form.customTitle.trim() || null,
        appliesTo: form.appliesTo,
        appliesDetail: form.appliesTo !== 'bill' ? form.appliesDetail.trim() || null : null,
      },
      conditions: {
        minSpendPaisa: isNaN(minSpendVal) ? null : Math.round(minSpendVal * 100),
        perCustomerLimit: isNaN(limitVal) ? null : limitVal,
        maxDiscountPaisa:
          form.dealType === 'percent' && !isNaN(maxDiscVal)
            ? Math.round(maxDiscVal * 100)
            : null,
        combinable: form.combinable,
      },
      schedule: {
        occasion: form.occasion,
        startDate: form.startDate || null,
        endDate: form.endDate || null,
        days: form.days,
        timeStart: form.timeStart || null,
        timeEnd: form.timeEnd || null,
      },
      channels: form.channels,
      promoCode: form.promoCode.trim() || null,
    }
  }

  const handleSaveDraft = () => {
    const payload = buildPayload()
    console.log('Save as draft:', { status: 'draft', ...payload })
    setNotification('Offer saved as draft')
    setTimeout(() => setNotification(null), 4000)
  }

  const handleCreateOffer = () => {
    if (mobileView !== 'preview') {
      setMobileView('preview')
    }
    const payload = buildPayload()
    console.log('Create offer draft:', payload)
    setNotification('Offer created successfully')
    setTimeout(() => setNotification(null), 4000)
  }

  return (
    <div className="min-h-screen bg-stone-100/70 p-4 sm:p-6 lg:p-8 font-sans text-stone-800">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Toast Notification Banner */}
        {notification && (
          <div className="bg-emerald-800 text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-2.5 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
              <span>{notification}</span>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="text-xs text-emerald-200 hover:text-white underline font-medium"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* PAGE HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/80 pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Create an offer
            </h1>
            <p className="text-sm text-stone-600 mt-1">
              Fill this in once. We'll show you exactly how it looks to your customers.
            </p>
          </div>

          {/* BELOW LG: Segmented Toggle Switch */}
          <div className="lg:hidden flex bg-stone-200/80 p-1 rounded-xl w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setMobileView('form')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                mobileView === 'form'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5 text-stone-600" />
              Edit offer
            </button>
            <button
              type="button"
              onClick={() => setMobileView('preview')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                mobileView === 'preview'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-emerald-600" />
              Customer view
            </button>
          </div>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_20rem] gap-8 items-start">
          {/* Left Form Pane */}
          <div className={mobileView === 'form' ? 'block' : 'hidden lg:block'}>
            <CreateOfferForm
              form={form}
              setForm={setForm}
              onSaveDraft={handleSaveDraft}
              onCreateOffer={handleCreateOffer}
            />
          </div>

          {/* Right Customer Preview Pane */}
          <div
            className={`sticky top-6 ${
              mobileView === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            <CustomerPreview form={form} />
          </div>

          {/* Right Column (Sidebar) */}
          <aside className="w-full lg:sticky lg:top-[90px]">
            <Sidebar 
              state={state} 
              updateState={updateState} 
              openSection={openSection} 
              setOpenSection={setOpenSection} 
            />
          </aside>

        </div>
      </main>
    </div>
  )
}
