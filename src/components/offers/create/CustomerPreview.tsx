'use client'

import React, { useState } from 'react'
import {
  Store,
  Receipt,
  ShoppingBag,
  Calendar,
  Clock,
  CalendarDays,
  UserCheck,
  Layers,
  Tag,
  Sparkles,
  Wifi,
  Signal,
  Battery,
  MessageSquare,
  Smartphone,
  CheckCircle2,
} from 'lucide-react'
import { FormState, ChannelId } from './types'
import { OCCASIONS, formatAdToBs } from '@/lib/bs-calendar'

interface CustomerPreviewProps {
  form: FormState
}

type PreviewTab = 'feed' | 'message' | 'receipt'

const CHANNEL_LABELS: Record<
  ChannelId,
  { label: string; emoji: string; color: string }
> = {
  dinein: { label: 'Dine-in', emoji: '🍽️', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  foodmandu: { label: 'Foodmandu', emoji: '🛵', color: 'bg-yellow-50 text-yellow-800 border-yellow-200' },
  pathao: { label: 'Pathao', emoji: '🏍️', color: 'bg-red-50 text-red-800 border-red-200' },
  viber: { label: 'Viber', emoji: '💬', color: 'bg-purple-50 text-purple-800 border-purple-200' },
}

export function CustomerPreview({ form }: CustomerPreviewProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('feed')

  const {
    name,
    description,
    dealType,
    percentOff,
    rupeesOff,
    freeItem,
    customTitle,
    appliesTo,
    appliesDetail,
    minSpend,
    perCustomerLimit,
    maxDiscount,
    combinable,
    occasion,
    endDate,
    days,
    timeStart,
    timeEnd,
    channels,
    promoCode,
  } = form

  const activeOccasion = OCCASIONS.find((o) => o.id === occasion)

  // Scope sentence derivation
  const getScopePhrase = () => {
    if (appliesTo === 'category' && appliesDetail.trim()) {
      return appliesDetail.trim()
    }
    if (appliesTo === 'item' && appliesDetail.trim()) {
      return appliesDetail.trim()
    }
    return 'your whole bill'
  }

  // Deal Headline & Hero tag
  const getDealHeroTag = () => {
    if (dealType === 'percent') {
      const p = parseFloat(percentOff) || 0
      return `${p}% OFF`
    }
    if (dealType === 'rupees') {
      const r = parseFloat(rupeesOff) || 0
      return `Rs ${r.toLocaleString('en-NP')} OFF`
    }
    if (dealType === 'bogo') {
      return '1 + 1 FREE'
    }
    if (dealType === 'free') {
      return freeItem.trim() ? `FREE ${freeItem.trim().toUpperCase()}` : 'FREE ITEM'
    }
    if (dealType === 'combo') {
      return 'COMBO DEAL'
    }
    if (dealType === 'points') {
      return 'BONUS POINTS'
    }
    if (dealType === 'custom') {
      return customTitle.trim() ? customTitle.trim().toUpperCase() : 'SPECIAL OFFER'
    }
    return null
  }

  const getDealSentence = () => {
    const scope = getScopePhrase()
    if (dealType === 'percent') {
      const p = parseFloat(percentOff) || 0
      return `Get ${p}% off ${scope}`
    }
    if (dealType === 'rupees') {
      const r = parseFloat(rupeesOff) || 0
      return `Get Rs ${r.toLocaleString('en-NP')} off ${scope}`
    }
    if (dealType === 'bogo') {
      return scope !== 'your whole bill'
        ? `Buy 1, get 1 free on ${scope}`
        : 'Buy one, get one free'
    }
    if (dealType === 'free') {
      const item = freeItem.trim() || 'item'
      return scope !== 'your whole bill'
        ? `A free ${item} with ${scope}`
        : `A free ${item} with your order`
    }
    if (dealType === 'combo') {
      return `Special combo deal on ${scope}`
    }
    if (dealType === 'points') {
      return `Earn extra reward points on ${scope}`
    }
    if (dealType === 'custom') {
      return customTitle.trim() || `Special offer on ${scope}`
    }
    return ''
  }

  // Worked Example Calculation
  const getWorkedMath = () => {
    if (dealType !== 'percent' && dealType !== 'rupees') return null

    const minSpendNum = parseFloat(minSpend) || 0
    const base = minSpendNum > 0 ? minSpendNum : 1000

    if (dealType === 'percent') {
      const p = parseFloat(percentOff) || 0
      if (p <= 0) return null
      let disc = (base * p) / 100
      const maxD = parseFloat(maxDiscount) || 0
      if (maxD > 0 && disc > maxD) {
        disc = maxD
      }
      const pay = Math.max(0, base - disc)
      return { base, disc, pay }
    }

    if (dealType === 'rupees') {
      const r = parseFloat(rupeesOff) || 0
      if (r <= 0) return null
      const pay = Math.max(0, base - r)
      return { base, disc: r, pay }
    }

    return null
  }

  const workedMath = getWorkedMath()

  // Time formatting helper
  const formatTimeStr = (t: string) => {
    if (!t) return ''
    const [hStr, mStr] = t.split(':')
    const h = parseInt(hStr, 10)
    if (isNaN(h)) return t
    const ampm = h >= 12 ? 'PM' : 'AM'
    const h12 = h % 12 === 0 ? 12 : h % 12
    return `${h12}:${mStr || '00'} ${ampm}`
  }

  const bsEndDate = formatAdToBs(endDate)

  return (
    <div className="w-full max-w-xs mx-auto lg:max-w-none space-y-3">
      {/* View Switcher Bar */}
      <div className="flex items-center justify-between bg-stone-200/80 p-1 rounded-xl">
        <button
          type="button"
          onClick={() => setActiveTab('feed')}
          className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition-all ${
            activeTab === 'feed'
              ? 'bg-white text-stone-900 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Smartphone className="w-3 h-3 text-emerald-600" />
          App Feed
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('message')}
          className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition-all ${
            activeTab === 'message'
              ? 'bg-white text-stone-900 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <MessageSquare className="w-3 h-3 text-purple-600" />
          Viber/SMS
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('receipt')}
          className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition-all ${
            activeTab === 'receipt'
              ? 'bg-white text-stone-900 shadow-xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Receipt className="w-3 h-3 text-amber-600" />
          Bill Receipt
        </button>
      </div>

      {/* Phone Mockup Frame */}
      <div className="bg-stone-900 p-2.5 rounded-[2.5rem] shadow-2xl border-4 border-stone-800 relative">
        {/* Inner Phone Screen */}
        <div className="bg-white rounded-[2rem] overflow-hidden text-stone-800 font-sans min-h-[500px] flex flex-col relative">
          {/* Status Bar */}
          <div className="pt-2 px-5 pb-1 bg-stone-50 flex items-center justify-between text-[11px] font-medium text-stone-600 border-b border-stone-100">
            <span>9:41</span>
            <div className="w-16 h-3.5 bg-stone-900 rounded-full flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-stone-800 rounded-full" />
            </div>
            <div className="flex items-center gap-1">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* TAB 1: App Feed View */}
          {activeTab === 'feed' && (
            <div className="p-4 space-y-4 flex-1 flex flex-col bg-stone-50/50">
              {/* Restaurant Branding Header */}
              <div className="flex items-center justify-between gap-2 bg-white p-2.5 rounded-2xl border border-stone-200/80 shadow-2xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-xl flex items-center justify-center shadow-xs">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-stone-900 flex items-center gap-1">
                      <span>Your Restaurant</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 fill-emerald-100" />
                    </div>
                    <div className="text-[10px] text-stone-500 font-medium">Verified Merchant</div>
                  </div>
                </div>

                {activeOccasion && (
                  <div className="bg-amber-50 text-amber-900 border border-amber-200/80 text-[11px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shrink-0 shadow-2xs">
                    <span>{activeOccasion.emoji}</span>
                    <span>{activeOccasion.name}</span>
                  </div>
                )}
              </div>

              {/* Deal Card or Empty State */}
              {!dealType ? (
                <div className="flex-1 flex flex-col justify-center items-center text-center p-6 bg-white border border-dashed border-stone-200 rounded-2xl my-auto">
                  <div className="w-10 h-10 bg-stone-100 text-stone-400 rounded-full flex items-center justify-center mb-3">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-bold text-stone-700">No deal selected</p>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                    Pick a deal in section 2 and it'll show up here, just as your customers will see it.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5 flex-1">
                  {/* Hero Gradient Deal Card */}
                  <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white rounded-2xl p-4 shadow-md relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />

                    <div className="inline-block bg-white/20 backdrop-blur-xs text-white text-[11px] font-extrabold px-2.5 py-1 rounded-md tracking-wider mb-2 border border-white/20">
                      {getDealHeroTag()}
                    </div>
                    <div className="text-base font-extrabold text-white leading-snug">
                      {getDealSentence()}
                    </div>

                    {name.trim() && (
                      <div className="text-xs font-semibold text-emerald-100 mt-2.5 pt-2 border-t border-white/15">
                        {name.trim()}
                      </div>
                    )}
                    {description.trim() && (
                      <div className="text-[11px] text-emerald-50/90 mt-0.5 leading-relaxed">
                        {description.trim()}
                      </div>
                    )}
                  </div>

                  {/* Worked Example Breakdown Card */}
                  {workedMath && (
                    <div className="bg-white border border-stone-200 rounded-2xl p-3.5 shadow-2xs space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-stone-800 border-b border-stone-100 pb-2">
                        <div className="flex items-center gap-1.5 text-emerald-700">
                          <Receipt className="w-4 h-4" />
                          <span>Estimated Savings</span>
                        </div>
                        <span className="text-[11px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full font-medium">
                          On Rs {workedMath.base.toLocaleString('en-NP')} order
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-stone-600 pt-0.5">
                        <span>Original total:</span>
                        <span className="line-through text-stone-400 font-mono">
                          Rs {workedMath.base.toLocaleString('en-NP')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-emerald-700 font-semibold">
                        <span>Discount applied:</span>
                        <span className="font-mono">- Rs {workedMath.disc.toLocaleString('en-NP')}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-extrabold text-stone-900 pt-1.5 border-t border-dashed border-stone-200">
                        <span>Customer pays:</span>
                        <span className="text-emerald-700 font-mono text-sm">
                          Rs {workedMath.pay.toLocaleString('en-NP')}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Conditions List */}
                  <div className="bg-white border border-stone-200 rounded-2xl p-3 shadow-2xs space-y-2">
                    <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                      Terms & Details
                    </div>

                    <div className="space-y-1.5">
                      {parseFloat(minSpend) > 0 && (
                        <div className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <ShoppingBag className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>Minimum order spend Rs {parseFloat(minSpend).toLocaleString('en-NP')}</span>
                        </div>
                      )}

                      {days.length > 0 && (
                        <div className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>Available on {days.join(', ')}</span>
                        </div>
                      )}

                      {timeStart && timeEnd && (
                        <div className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>
                            Valid {formatTimeStr(timeStart)} – {formatTimeStr(timeEnd)}
                          </span>
                        </div>
                      )}

                      {bsEndDate && (
                        <div className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <CalendarDays className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>Valid until {bsEndDate}</span>
                        </div>
                      )}

                      {perCustomerLimit && (
                        <div className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <UserCheck className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>Limit {perCustomerLimit} per customer</span>
                        </div>
                      )}

                      {combinable && (
                        <div className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <Layers className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>Combinable with other offers</span>
                        </div>
                      )}
                    </div>

                    {/* Promo Code Pill */}
                    {promoCode.trim() && (
                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                        <span className="text-xs text-stone-500 font-medium">Promo code:</span>
                        <div className="inline-flex items-center gap-1.5 bg-stone-900 text-white text-xs px-3 py-1 rounded-lg font-mono font-bold tracking-widest shadow-xs">
                          <Tag className="w-3 h-3 text-emerald-400" />
                          <span>{promoCode.trim().toUpperCase()}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Channel Badges */}
                  {channels.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {channels.map((ch) => (
                        <span
                          key={ch}
                          className={`text-[11px] px-2.5 py-1 rounded-lg font-semibold border flex items-center gap-1 shadow-2xs ${
                            CHANNEL_LABELS[ch]?.color || 'bg-stone-100 text-stone-700 border-stone-200'
                          }`}
                        >
                          <span>{CHANNEL_LABELS[ch]?.emoji}</span>
                          <span>{CHANNEL_LABELS[ch]?.label}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Viber / Message Notification View */}
          {activeTab === 'message' && (
            <div className="p-4 flex-1 flex flex-col justify-center bg-stone-100/80 space-y-4">
              <div className="text-center">
                <span className="text-[11px] font-semibold text-stone-500 bg-stone-200 px-3 py-1 rounded-full">
                  Today 11:30 AM
                </span>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-200/80 max-w-[260px] mx-auto space-y-2">
                <div className="flex items-center gap-2 border-b border-stone-100 pb-2">
                  <div className="w-7 h-7 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xs">
                    V
                  </div>
                  <div className="text-xs font-bold text-stone-900">Your Restaurant</div>
                </div>

                <p className="text-xs text-stone-800 leading-relaxed font-normal">
                  {activeOccasion ? `${activeOccasion.emoji} ${activeOccasion.name} Offer!` : '🎉 Special Offer!'}
                  <br />
                  <span className="font-bold text-emerald-700">{getDealSentence()}</span>
                  {name ? ` (${name})` : ''}.
                  {minSpend ? ` Minimum spend Rs ${minSpend}.` : ''}
                  {promoCode ? ` Use code: ${promoCode.toUpperCase()}` : ''}
                  {bsEndDate ? ` Valid till ${bsEndDate}.` : ''}
                </p>

                <div className="text-[10px] text-stone-400 text-right font-medium">Delivered</div>
              </div>
            </div>
          )}

          {/* TAB 3: Bill Receipt View */}
          {activeTab === 'receipt' && (
            <div className="p-4 flex-1 flex flex-col justify-center bg-stone-100 font-mono text-xs">
              <div className="bg-white p-4 rounded-xl border border-stone-300 shadow-md space-y-3 relative">
                {/* Perforated top decoration */}
                <div className="text-center border-b border-dashed border-stone-300 pb-2 space-y-0.5">
                  <div className="font-bold text-sm text-stone-900 uppercase">Your Restaurant</div>
                  <div className="text-[10px] text-stone-500">Kathmandu, Nepal</div>
                  <div className="text-[10px] text-stone-500">CUSTOMER RECEIPT</div>
                </div>

                <div className="space-y-1 text-[11px] text-stone-700">
                  <div className="flex justify-between">
                    <span>1x Special Order</span>
                    <span>Rs {workedMath ? workedMath.base : 1000}</span>
                  </div>
                  {workedMath && (
                    <div className="flex justify-between font-bold text-emerald-700 pt-1 border-t border-stone-100">
                      <span>Discount ({getDealHeroTag()})</span>
                      <span>- Rs {workedMath.disc}</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-dashed border-stone-300 pt-2 flex justify-between font-bold text-sm text-stone-900">
                  <span>TOTAL PAID</span>
                  <span className="text-emerald-700">
                    Rs {workedMath ? workedMath.pay : 1000}
                  </span>
                </div>

                <div className="text-center text-[10px] text-stone-400 pt-1">
                  Thank you for visiting!
                </div>
              </div>
            </div>
          )}

          {/* Bottom Home Indicator */}
          <div className="w-full pb-2 pt-1 flex justify-center bg-white border-t border-stone-100">
            <div className="w-24 h-1 bg-stone-300 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
