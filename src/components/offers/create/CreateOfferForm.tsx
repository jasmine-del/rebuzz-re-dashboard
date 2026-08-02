'use client'

import React, { useState } from 'react'
import { Plus, Sparkles, Wand2, Copy, Check, ClipboardList } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { FormState, DealType, AppliesTo } from './types'
import { OCCASIONS, formatAdToBs } from '@/lib/bs-calendar'

interface CreateOfferFormProps {
  form: FormState
  setForm: React.Dispatch<React.SetStateAction<FormState>>
  onSaveDraft: () => void
  onCreateOffer: () => void
}

const DEAL_TYPES: { id: DealType; label: string; emoji: string; desc: string }[] = [
  { id: 'percent', label: 'Percentage off', emoji: '🏷️', desc: 'Discount by %' },
  { id: 'rupees', label: 'Rupee discount', emoji: '💵', desc: 'Flat Rs savings' },
  { id: 'bogo', label: 'Buy 1, get 1 free', emoji: '🎁', desc: 'BOGO special' },
  { id: 'free', label: 'Free item', emoji: '🍰', desc: 'Free side/drink' },
  { id: 'combo', label: 'Combo deal', emoji: '🍱', desc: 'Bundle offer' },
  { id: 'points', label: 'Bonus points', emoji: '🌟', desc: 'Loyalty bonus' },
  { id: 'custom', label: 'Custom offer', emoji: '✨', desc: 'Custom deal rule' },
]

const APPLIES_TO_OPTIONS: { id: AppliesTo; label: string }[] = [
  { id: 'bill', label: 'The whole bill' },
  { id: 'category', label: 'A menu category' },
  { id: 'item', label: 'A specific item' },
]

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const DAY_PRESETS: { label: string; days: string[] }[] = [
  { label: 'Every day', days: DAYS_OF_WEEK },
  { label: 'Weekdays', days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'] },
  { label: 'Weekend (Fri–Sat)', days: ['Fri', 'Sat'] },
  { label: 'Clear', days: [] },
]

export function CreateOfferForm({
  form,
  setForm,
  onSaveDraft,
  onCreateOffer,
}: CreateOfferFormProps) {
  const [showCustomDealInput, setShowCustomDealInput] = useState(false)

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSelectOccasion = (occId: string) => {
    const isSelected = form.occasion === occId
    if (isSelected) {
      setForm((prev) => ({ ...prev, occasion: null }))
      return
    }

    const occ = OCCASIONS.find((o) => o.id === occId)
    if (occ) {
      const dates = occ.getDates()

      // TODO: optional festival deal-value suggestions where that would hook in.

      setForm((prev) => ({
        ...prev,
        occasion: occId,
        startDate: dates.startDate,
        endDate: dates.endDate,
      }))
    }
  }

  const handleDateChange = (field: 'startDate' | 'endDate', val: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: val,
      occasion: null, // Clear occasion when manually editing date
    }))
  }

  const toggleDay = (day: string) => {
    setForm((prev) => {
      const exists = prev.days.includes(day)
      const newDays = exists ? prev.days.filter((d) => d !== day) : [...prev.days, day]
      return { ...prev, days: newDays }
    })
  }

  const handleAddCustomDeal = () => {
    updateField('dealType', 'custom')
    setShowCustomDealInput(true)
  }

  // ── Promo code helpers ──
  const [copied, setCopied] = useState(false)

  const generatePromoCode = () => {
    const occ = form.occasion ? OCCASIONS.find((o) => o.id === form.occasion) : null
    const base = (occ?.name || form.appliesDetail || form.freeItem || 'SAVE')
      .toUpperCase()
      .replace(/[^A-Z]/g, '')
      .slice(0, 8) || 'SAVE'
    const suffix =
      form.dealType === 'percent' && form.percentOff ? form.percentOff :
      form.dealType === 'rupees' && form.rupeesOff ? form.rupeesOff :
      form.dealType === 'bogo' ? 'BOGO' : ''
    updateField('promoCode', base + suffix)
  }

  const copyPromoCode = async () => {
    if (!form.promoCode) return
    try {
      await navigator.clipboard.writeText(form.promoCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch { /* clipboard unavailable — ignore */ }
  }

  // ── Live plain-language summary of the configured offer ──
  const dealPhrase = (() => {
    switch (form.dealType) {
      case 'percent': return form.percentOff ? `${form.percentOff}% off` : null
      case 'rupees':  return form.rupeesOff ? `Rs ${form.rupeesOff} off` : null
      case 'bogo':    return 'Buy 1, get 1 free'
      case 'free':    return form.freeItem ? `Free ${form.freeItem}` : 'A free item'
      case 'points':  return 'Bonus loyalty points'
      case 'combo':
      case 'custom':  return form.customTitle || null
      default:        return null
    }
  })()

  const summaryParts = (() => {
    if (!dealPhrase) return []
    const parts: string[] = []
    const target =
      form.appliesTo === 'bill' ? 'on the whole bill' :
      form.appliesTo === 'category' ? `on ${form.appliesDetail || 'a menu category'}` :
      `on ${form.appliesDetail || 'a specific item'}`
    parts.push(`${dealPhrase} ${target}`)
    if (form.minSpend) parts.push(`min spend Rs ${form.minSpend}`)
    if (form.dealType === 'percent' && form.maxDiscount) parts.push(`capped at Rs ${form.maxDiscount}`)
    if (form.perCustomerLimit) parts.push(`limit ${form.perCustomerLimit} per customer`)
    const occ = form.occasion ? OCCASIONS.find((o) => o.id === form.occasion) : null
    if (occ) parts.push(`during ${occ.name}`)
    else if (form.startDate && form.endDate) parts.push(`${form.startDate} to ${form.endDate}`)
    if (form.days.length > 0 && form.days.length < 7) parts.push(`${form.days.join(', ')} only`)
    if (form.timeStart && form.timeEnd) parts.push(`${form.timeStart}–${form.timeEnd}`)
    if (form.promoCode) parts.push(`code ${form.promoCode}`)
    return parts
  })()

  return (
    <div className="space-y-6">
      {/* SECTION 1: The deal */}
      <div className="flex gap-4 items-start">
        <div className="w-8 h-8 rounded-full bg-stone-200 text-stone-800 font-bold text-sm flex items-center justify-center shrink-0 mt-0.5 select-none shadow-2xs">
          1
        </div>
        <div className="flex-1 bg-white border border-stone-200/90 rounded-2xl p-5 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold bg-linear-to-r from-[#5B7CFA] to-[#3D5AF0] bg-clip-text text-transparent">The deal</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Choose what discount or freebie your customers receive.
              </p>
            </div>

            {/* "+ Add Custom Deal Type" Action Button */}
            <button
              type="button"
              onClick={handleAddCustomDeal}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add custom deal</span>
            </button>
          </div>

          {/* Deal Type Emoji Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {DEAL_TYPES.map((dt) => {
              const selected = form.dealType === dt.id
              return (
                <button
                  key={dt.id}
                  type="button"
                  onClick={() => {
                    updateField('dealType', dt.id)
                    if (dt.id === 'custom' || dt.id === 'combo') {
                      setShowCustomDealInput(true)
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selected
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-stone-900'
                      : 'bg-white border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <div className="text-xl mb-1">{dt.emoji}</div>
                  <div className="text-xs font-bold leading-tight">{dt.label}</div>
                  <div className="text-[11px] text-stone-500 mt-0.5">{dt.desc}</div>
                </button>
              )
            })}
          </div>

          {/* Adaptive Value Field */}
          {form.dealType === 'percent' && (
            <div className="space-y-1.5 pt-1">
              <Label htmlFor="percent-off" className="text-xs font-semibold text-stone-700">
                Discount percentage *
              </Label>
              <div className="relative max-w-xs">
                <Input
                  id="percent-off"
                  type="number"
                  min="1"
                  max="100"
                  value={form.percentOff}
                  onChange={(e) => updateField('percentOff', e.target.value)}
                  placeholder="15"
                  className="bg-stone-50/50 border-stone-200 pr-8 focus-visible:ring-emerald-500"
                />
                <span className="absolute right-3 top-2.5 text-xs text-stone-500 font-semibold">
                  %
                </span>
              </div>
            </div>
          )}

          {form.dealType === 'rupees' && (
            <div className="space-y-1.5 pt-1">
              <Label htmlFor="rupees-off" className="text-xs font-semibold text-stone-700">
                Discount amount in Rs *
              </Label>
              <div className="relative max-w-xs">
                <span className="absolute left-3 top-2.5 text-xs text-stone-500 font-semibold">
                  Rs
                </span>
                <Input
                  id="rupees-off"
                  type="number"
                  min="1"
                  value={form.rupeesOff}
                  onChange={(e) => updateField('rupeesOff', e.target.value)}
                  placeholder="100"
                  className="bg-stone-50/50 border-stone-200 pl-9 focus-visible:ring-emerald-500"
                />
              </div>
            </div>
          )}

          {form.dealType === 'free' && (
            <div className="space-y-1.5 pt-1">
              <Label htmlFor="free-item" className="text-xs font-semibold text-stone-700">
                Which item is free? *
              </Label>
              <Input
                id="free-item"
                type="text"
                value={form.freeItem}
                onChange={(e) => updateField('freeItem', e.target.value)}
                placeholder="e.g. Sweet Lassi, Slice of Cake"
                className="bg-stone-50/50 border-stone-200 focus-visible:ring-emerald-500 max-w-sm"
              />
            </div>
          )}

          {(form.dealType === 'custom' || form.dealType === 'combo' || showCustomDealInput) && (
            <div className="space-y-1.5 pt-1 p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl">
              <Label htmlFor="custom-title" className="text-xs font-semibold text-emerald-950 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                Custom deal title or offer sentence *
              </Label>
              <Input
                id="custom-title"
                type="text"
                value={form.customTitle}
                onChange={(e) => updateField('customTitle', e.target.value)}
                placeholder="e.g. Buy 2 MoMo & get 1 Coke free, or 2x Reward Points"
                className="bg-white border-emerald-300 focus-visible:ring-emerald-500"
              />
              <p className="text-[11px] text-emerald-800">
                Type the exact deal phrase as you want customers to read it.
              </p>
            </div>
          )}

          {/* Applies To Chips */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <Label className="text-xs font-semibold text-stone-700">Applies to</Label>
            <div className="flex flex-wrap gap-2">
              {APPLIES_TO_OPTIONS.map((opt) => {
                const selected = form.appliesTo === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField('appliesTo', opt.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      selected
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>

            {form.appliesTo !== 'bill' && (
              <div className="pt-2 max-w-sm">
                <Label htmlFor="applies-detail" className="text-xs font-semibold text-stone-700">
                  {form.appliesTo === 'category' ? 'Category name' : 'Item name'}
                </Label>
                <Input
                  id="applies-detail"
                  type="text"
                  value={form.appliesDetail}
                  onChange={(e) => updateField('appliesDetail', e.target.value)}
                  placeholder={
                    form.appliesTo === 'category'
                      ? 'e.g. MoMo & Noodles'
                      : 'e.g. Chicken Steam MoMo'
                  }
                  className="bg-stone-50/50 border-stone-200 focus-visible:ring-emerald-500 mt-1"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2: Conditions */}
      <div className="flex gap-4 items-start">
        <div className="w-8 h-8 rounded-full bg-stone-200 text-stone-800 font-bold text-sm flex items-center justify-center shrink-0 mt-0.5 select-none shadow-2xs">
          2
        </div>
        <div className="flex-1 bg-white border border-stone-200/90 rounded-2xl p-5 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-bold bg-linear-to-r from-[#5B7CFA] to-[#3D5AF0] bg-clip-text text-transparent">Conditions</h2>
            <p className="text-xs text-stone-500 mt-0.5">
              All optional. Leave blank for no limit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Min Spend */}
            <div className="space-y-1.5">
              <Label htmlFor="min-spend" className="text-xs font-semibold text-stone-700">
                Minimum order spend (Rs)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs text-stone-500 font-semibold">
                  Rs
                </span>
                <Input
                  id="min-spend"
                  type="number"
                  min="0"
                  value={form.minSpend}
                  onChange={(e) => updateField('minSpend', e.target.value)}
                  placeholder="e.g. 500"
                  className="bg-stone-50/50 border-stone-200 pl-9 focus-visible:ring-emerald-500"
                />
              </div>
            </div>

            {/* Per Customer Limit */}
            <div className="space-y-1.5">
              <Label htmlFor="per-cust-limit" className="text-xs font-semibold text-stone-700">
                Limit per customer
              </Label>
              <Input
                id="per-cust-limit"
                type="number"
                min="1"
                value={form.perCustomerLimit}
                onChange={(e) => updateField('perCustomerLimit', e.target.value)}
                placeholder="e.g. 1"
                className="bg-stone-50/50 border-stone-200 focus-visible:ring-emerald-500"
              />
            </div>
          </div>

          {/* Max Discount (Only shown for percentage deal) */}
          {form.dealType === 'percent' && (
            <div className="space-y-1.5 pt-1 max-w-sm">
              <Label htmlFor="max-discount" className="text-xs font-semibold text-stone-700">
                Maximum discount cap (Rs)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs text-stone-500 font-semibold">
                  Rs
                </span>
                <Input
                  id="max-discount"
                  type="number"
                  min="0"
                  value={form.maxDiscount}
                  onChange={(e) => updateField('maxDiscount', e.target.value)}
                  placeholder="e.g. 300"
                  className="bg-stone-50/50 border-stone-200 pl-9 focus-visible:ring-emerald-500"
                />
              </div>
              <p className="text-xs text-stone-500">
                Caps a % deal so a big bill doesn't cost you too much
              </p>
            </div>
          )}

          {/* Combinable Switch */}
          <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-4">
            <div>
              <Label htmlFor="combinable-switch" className="text-xs font-semibold text-stone-800 cursor-pointer">
                Can be used with other offers
              </Label>
              <p className="text-xs text-stone-500 mt-0.5">most owners keep offers separate</p>
            </div>
            <Switch
              id="combinable-switch"
              checked={form.combinable}
              onCheckedChange={(val) => updateField('combinable', val)}
            />
          </div>
        </div>
      </div>

      {/* SECTION 3: When it runs */}
      <div className="flex gap-4 items-start">
        <div className="w-8 h-8 rounded-full bg-stone-200 text-stone-800 font-bold text-sm flex items-center justify-center shrink-0 mt-0.5 select-none shadow-2xs">
          3
        </div>
        <div className="flex-1 bg-white border border-stone-200/90 rounded-2xl p-5 shadow-xs space-y-5">
          <div>
            <h2 className="text-base font-bold bg-linear-to-r from-[#5B7CFA] to-[#3D5AF0] bg-clip-text text-transparent">When it runs</h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Pick a festival occasion or choose custom start and end dates.
            </p>
          </div>

          {/* Occasion Emoji Chips */}
          <div className="space-y-2">
            <Label className="text-xs font-semibold text-stone-700">
              Occasion / Festival shortcut
            </Label>
            <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-1.5 bg-stone-50/80 rounded-xl border border-stone-200">
              {OCCASIONS.map((occ) => {
                const selected = form.occasion === occ.id
                return (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => handleSelectOccasion(occ.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                      selected
                        ? 'bg-amber-100 text-amber-900 border border-amber-300 shadow-2xs'
                        : 'bg-white text-stone-700 border border-stone-200/80 hover:bg-stone-100'
                    }`}
                  >
                    <span>{occ.emoji}</span>
                    <span>{occ.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Start and End Date Pickers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="space-y-1">
              <Label htmlFor="start-date" className="text-xs font-semibold text-stone-700">
                Start date
              </Label>
              <Input
                id="start-date"
                type="date"
                value={form.startDate}
                onChange={(e) => handleDateChange('startDate', e.target.value)}
                className="bg-stone-50/50 border-stone-200 focus-visible:ring-emerald-500"
              />
              <div className="text-xs text-emerald-700 font-medium h-4">
                {formatAdToBs(form.startDate) || ''}
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="end-date" className="text-xs font-semibold text-stone-700">
                End date
              </Label>
              <Input
                id="end-date"
                type="date"
                value={form.endDate}
                onChange={(e) => handleDateChange('endDate', e.target.value)}
                className="bg-stone-50/50 border-stone-200 focus-visible:ring-emerald-500"
              />
              <div className="text-xs text-emerald-700 font-medium h-4">
                {formatAdToBs(form.endDate) || ''}
              </div>
            </div>
          </div>

          {/* Days of Week Chips */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label className="text-xs font-semibold text-stone-700">
                Specific days of week (optional)
              </Label>
              <div className="flex flex-wrap gap-1.5">
                {DAY_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, days: preset.days }))}
                    className="px-2.5 py-1 rounded-md text-[11px] font-semibold border border-stone-200 bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-700 transition-all"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DAYS_OF_WEEK.map((d) => {
                const selected = form.days.includes(d)
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleDay(d)}
                    className={`w-10 h-9 rounded-lg text-xs font-semibold border transition-all ${
                      selected
                        ? 'bg-stone-900 text-white border-stone-900 shadow-2xs'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    {d}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Time Window */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <Label className="text-xs font-semibold text-stone-700">
              Active hours window (optional)
            </Label>
            <div className="flex items-center gap-3 max-w-xs">
              <Input
                type="time"
                value={form.timeStart}
                onChange={(e) => updateField('timeStart', e.target.value)}
                className="bg-stone-50/50 border-stone-200 focus-visible:ring-emerald-500 text-xs"
              />
              <span className="text-xs text-stone-500 font-medium">to</span>
              <Input
                type="time"
                value={form.timeEnd}
                onChange={(e) => updateField('timeEnd', e.target.value)}
                className="bg-stone-50/50 border-stone-200 focus-visible:ring-emerald-500 text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: Promo code */}
      <div className="flex gap-4 items-start">
        <div className="w-8 h-8 rounded-full bg-stone-200 text-stone-800 font-bold text-sm flex items-center justify-center shrink-0 mt-0.5 select-none shadow-2xs">
          4
        </div>
        <div className="flex-1 bg-white border border-stone-200/90 rounded-2xl p-5 shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-bold bg-linear-to-r from-[#5B7CFA] to-[#3D5AF0] bg-clip-text text-transparent">Promo code</h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Optional custom code customers type at checkout.
            </p>
          </div>

          <div className="space-y-1.5 max-w-md">
            <Label htmlFor="promo-code" className="text-xs font-semibold text-stone-700">
              Code
            </Label>
            <div className="flex items-center gap-2">
              <Input
                id="promo-code"
                type="text"
                value={form.promoCode}
                onChange={(e) => updateField('promoCode', e.target.value.toUpperCase())}
                placeholder="DASHAIN20"
                className="bg-stone-50/50 border-stone-200 focus-visible:ring-emerald-500 font-mono uppercase tracking-wider"
              />
              <button
                type="button"
                onClick={generatePromoCode}
                title="Generate a code from the deal and occasion"
                className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Generate
              </button>
              <button
                type="button"
                onClick={copyPromoCode}
                disabled={!form.promoCode}
                title="Copy code"
                className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-all disabled:opacity-40 disabled:cursor-not-allowed border-stone-200 bg-white text-stone-600 hover:bg-stone-100"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* LIVE OFFER SUMMARY */}
      {summaryParts.length > 0 && (
        <div className="ml-12 bg-linear-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
          <div className="bg-white border border-emerald-200 rounded-lg p-1.5 shrink-0">
            <ClipboardList className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-emerald-900">Your offer so far</p>
            <p className="text-sm text-emerald-800 mt-0.5 leading-relaxed">
              <span className="font-semibold">{summaryParts[0]}</span>
              {summaryParts.length > 1 && ' · ' + summaryParts.slice(1).join(' · ')}
            </p>
          </div>
        </div>
      )}

      {/* FORM FOOTER ACTIONS */}
      <div className="pt-4 flex items-center justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onSaveDraft}
          className="border-stone-300 text-stone-700 hover:bg-stone-100"
        >
          Save as draft
        </Button>
        <Button
          type="button"
          onClick={onCreateOffer}
          className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm font-medium px-5"
        >
          Create offer
        </Button>
      </div>
    </div>
  )
}
