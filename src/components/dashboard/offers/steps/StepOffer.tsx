'use client'

import React, { useState } from 'react'
import { Check, Search, X, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  OfferState,
  DiscountGroup,
  DISCOUNT_GROUPS,
  NEEDS_VALUE,
  NEEDS_FREE_ITEM,
  CATEGORIES,
  OfferType,
} from '../types'

const MENU_ITEMS = [
  { name: 'Classic Latte',     sku: 'HB-01', category: 'Hot Beverages' },
  { name: 'Cappuccino',        sku: 'HB-02', category: 'Hot Beverages' },
  { name: 'Espresso',          sku: 'HB-03', category: 'Hot Beverages' },
  { name: 'Flat White',        sku: 'HB-04', category: 'Hot Beverages' },
  { name: 'Masala Chai',       sku: 'HB-05', category: 'Hot Beverages' },
  { name: 'Cold Brew',         sku: 'CB-01', category: 'Cold Beverages' },
  { name: 'Iced Latte',        sku: 'CB-02', category: 'Cold Beverages' },
  { name: 'Fresh Lemonade',    sku: 'CB-03', category: 'Cold Beverages' },
  { name: 'Mango Smoothie',    sku: 'CB-04', category: 'Cold Beverages' },
  { name: 'Almond Croissant',  sku: 'PA-01', category: 'Pastries' },
  { name: 'Blueberry Muffin',  sku: 'PA-02', category: 'Pastries' },
  { name: 'Butter Croissant',  sku: 'PA-03', category: 'Pastries' },
  { name: 'Avocado Toast',     sku: 'FD-01', category: 'Meals' },
  { name: 'Club Sandwich',     sku: 'FD-02', category: 'Meals' },
  { name: 'Margherita Pizza',  sku: 'FD-03', category: 'Meals' },
  { name: 'Cheesecake',        sku: 'DS-01', category: 'Desserts' },
  { name: 'Chocolate Brownie', sku: 'DS-02', category: 'Desserts' },
  { name: 'Tiramisu',          sku: 'DS-03', category: 'Desserts' },
]

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function StepOffer({ state, updateState }: Props) {
  const [itemQuery, setItemQuery] = useState('')

  const needsValue    = state.offer ? NEEDS_VALUE.includes(state.offer)     : false
  const needsFreeItem = state.offer ? NEEDS_FREE_ITEM.includes(state.offer) : false

  const filteredItems = itemQuery.trim()
    ? MENU_ITEMS.filter(it =>
        it.name.toLowerCase().includes(itemQuery.toLowerCase()) ||
        it.sku.toLowerCase().includes(itemQuery.toLowerCase()) ||
        it.category.toLowerCase().includes(itemQuery.toLowerCase())
      )
    : MENU_ITEMS

  const toggleItem = (name: string) => {
    if (state.items.includes(name)) {
      updateState({ items: state.items.filter(i => i !== name) })
    } else {
      updateState({ items: [...state.items, name] })
    }
  }

  return (
    <div className="space-y-8">
      {/* ── Grouped discount selector ── */}
      <div className="space-y-5">
        {DISCOUNT_GROUPS.map((group: DiscountGroup) => (
          <div key={group.label}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">{group.label}</p>
            <div className="grid grid-cols-2 gap-2.5">
              {group.options.map((opt) => {
                const isSelected = state.offer === opt.id
                return (
                  <button
                    key={opt.id}
                    id={`offer-type-${opt.id}`}
                    onClick={() => updateState({ offer: opt.id as OfferType })}
                    className={`relative flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/60 shadow-sm ring-1 ring-blue-500/30'
                        : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                    )}
                    <span className="text-xl shrink-0">{opt.emoji}</span>
                    <div className="min-w-0">
                      <p className={`text-[13px] font-semibold leading-tight ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                        {opt.label}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{opt.sublabel}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* ── Amount input ── */}
      {needsValue && (
        <div className="space-y-2 animate-in fade-in slide-in-from-top-1">
          <Label className="text-slate-700 font-medium">
            {state.offer === 'percent' ? 'Discount amount (%)' : state.offer === 'rupees' ? 'Discount amount (Rs)' : 'Multiplier (×)'}
          </Label>
          <div className="relative max-w-[180px]">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium select-none">
              {state.offer === 'percent' ? '%' : state.offer === 'rupees' ? 'Rs' : '×'}
            </span>
            <Input
              id="offer-value"
              type="number"
              min="0"
              placeholder="0"
              value={state.value}
              onChange={(e) => updateState({ value: e.target.value })}
              className="pl-8 bg-slate-50 border-slate-200 tabular-nums"
            />
          </div>
        </div>
      )}

      {/* ── Free item name ── */}
      {needsFreeItem && (
        <div className="space-y-2 animate-in fade-in slide-in-from-top-1">
          <Label className="text-slate-700 font-medium">Free item name</Label>
          <Input
            id="offer-free-item"
            placeholder="e.g. slice of cake"
            value={state.freeItem}
            onChange={(e) => updateState({ freeItem: e.target.value })}
            className="bg-slate-50 border-slate-200 max-w-sm"
          />
          <p className="text-[11px] text-slate-500">What the customer receives — shown on their message</p>
        </div>
      )}

      {/* ── Item scope ── */}
      {state.offer && (
        <div className="space-y-3 animate-in fade-in">
          <Label className="text-slate-700 font-medium">Applies to</Label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'all',      label: 'Whole menu',      desc: 'All items' },
              { id: 'category', label: 'A category',      desc: 'e.g. Hot Beverages' },
              { id: 'items',    label: 'Specific items',  desc: 'Select individually' },
            ].map((scope) => {
              const isSel = state.scope === scope.id
              return (
                <button
                  key={scope.id}
                  id={`scope-${scope.id}`}
                  onClick={() => updateState({ scope: scope.id as OfferState['scope'] })}
                  className={`flex flex-col items-start p-3.5 rounded-xl border text-left transition-all ${
                    isSel
                      ? 'border-blue-500 bg-blue-50/60 shadow-sm'
                      : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className={`text-[13px] font-semibold ${isSel ? 'text-blue-900' : 'text-slate-800'}`}>{scope.label}</span>
                    <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${isSel ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
                      {isSel && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-500">{scope.desc}</span>
                </button>
              )
            })}
          </div>

          {/* Category picker */}
          {state.scope === 'category' && (
            <div className="pt-3 animate-in fade-in slide-in-from-top-1">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const isSel = state.category === cat
                  return (
                    <button
                      key={cat}
                      onClick={() => updateState({ category: cat })}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] border transition-all ${
                        isSel
                          ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {isSel && <Check className="w-3.5 h-3.5" />}
                      {cat}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Specific items picker */}
          {state.scope === 'items' && (
            <div className="pt-3 animate-in fade-in slide-in-from-top-1 space-y-3">
              {/* Selected chips */}
              {state.items.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {state.items.map((name) => (
                    <span key={name} className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium">
                      {name}
                      <button
                        type="button"
                        onClick={() => toggleItem(name)}
                        className="p-0.5 rounded-full hover:bg-blue-100 text-blue-500"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={() => updateState({ items: [] })}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-700 px-2 py-1"
                  >
                    Clear all
                  </button>
                </div>
              )}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search by item name, SKU or category..."
                  className="pl-9 bg-slate-50 border-slate-200"
                  value={itemQuery}
                  onChange={(e) => setItemQuery(e.target.value)}
                />
              </div>
              <div className="max-h-56 overflow-y-auto rounded-lg border border-slate-200 divide-y divide-slate-100">
                {filteredItems.length === 0 ? (
                  <div className="p-4 text-center text-sm text-slate-500">No items match "{itemQuery.trim()}"</div>
                ) : (
                  filteredItems.map((item) => {
                    const isSel = state.items.includes(item.name)
                    return (
                      <button
                        key={item.sku}
                        type="button"
                        onClick={() => toggleItem(item.name)}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors ${isSel ? 'bg-blue-50/60' : 'hover:bg-slate-50'}`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={`h-5 w-5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${isSel ? 'bg-blue-500 border-blue-500' : 'border-slate-300 bg-white'}`}>
                            {isSel ? <Check className="h-3.5 w-3.5 text-white" /> : <Plus className="h-3 w-3 text-slate-400" />}
                          </span>
                          <span className={`text-sm font-medium truncate ${isSel ? 'text-blue-900' : 'text-slate-800'}`}>{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] text-slate-400">{item.category}</span>
                          <span className="text-[10px] font-mono text-slate-400 bg-slate-100 rounded px-1.5 py-0.5">{item.sku}</span>
                        </div>
                      </button>
                    )
                  })
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Usage limit ── */}
      {state.offer && (
        <div className="space-y-3 animate-in fade-in">
          <Label className="text-slate-700 font-medium">Uses per customer</Label>
          <div className="flex gap-2">
            {[
              { id: 'unlimited', label: 'Unlimited' },
              { id: 'once',      label: 'Once only'  },
            ].map((u) => (
              <button
                key={u.id}
                id={`usage-${u.id}`}
                onClick={() => updateState({ usageLimit: u.id as OfferState['usageLimit'] })}
                className={`px-4 py-2 text-sm font-medium rounded-xl border transition-all ${
                  state.usageLimit === u.id
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
