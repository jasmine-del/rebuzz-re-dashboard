import React, { useMemo, useState } from "react"
import { OfferState } from "@/lib/offerBuilder"
import { Search, Check, X, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

const CATEGORIES = ['Hot Beverages', 'Cold Beverages', 'Pastries', 'Food', 'Desserts']

const MENU_ITEMS: { name: string; sku: string; category: string }[] = [
  { name: 'Classic Latte', sku: 'HB-01', category: 'Hot Beverages' },
  { name: 'Cappuccino', sku: 'HB-02', category: 'Hot Beverages' },
  { name: 'Espresso', sku: 'HB-03', category: 'Hot Beverages' },
  { name: 'Flat White', sku: 'HB-04', category: 'Hot Beverages' },
  { name: 'Masala Chai', sku: 'HB-05', category: 'Hot Beverages' },
  { name: 'Cold Brew', sku: 'CB-01', category: 'Cold Beverages' },
  { name: 'Iced Latte', sku: 'CB-02', category: 'Cold Beverages' },
  { name: 'Fresh Lemonade', sku: 'CB-03', category: 'Cold Beverages' },
  { name: 'Mango Smoothie', sku: 'CB-04', category: 'Cold Beverages' },
  { name: 'Almond Croissant', sku: 'PA-01', category: 'Pastries' },
  { name: 'Blueberry Muffin', sku: 'PA-02', category: 'Pastries' },
  { name: 'Butter Croissant', sku: 'PA-03', category: 'Pastries' },
  { name: 'Avocado Toast', sku: 'FD-01', category: 'Food' },
  { name: 'Club Sandwich', sku: 'FD-02', category: 'Food' },
  { name: 'Margherita Pizza', sku: 'FD-03', category: 'Food' },
  { name: 'Cheesecake', sku: 'DS-01', category: 'Desserts' },
  { name: 'Chocolate Brownie', sku: 'DS-02', category: 'Desserts' },
  { name: 'Tiramisu', sku: 'DS-03', category: 'Desserts' },
]

export function ItemsSection({ state, updateState }: Props) {
  const scopes = [
    { id: 'all', label: 'All items', desc: 'Applies to entire menu' },
    { id: 'category', label: 'A category', desc: 'e.g. Hot Beverages' },
    { id: 'items', label: 'Specific items', desc: 'Select individual items' },
  ] as const

  const [itemQuery, setItemQuery] = useState('')
  const [catQuery, setCatQuery] = useState('')

  const selected = state.items ?? []

  const toggleItem = (name: string) => {
    if (selected.includes(name)) {
      updateState({ items: selected.filter(i => i !== name) })
    } else {
      updateState({ items: [...selected, name] })
    }
  }

  const filteredItems = useMemo(() => {
    const q = itemQuery.trim().toLowerCase()
    if (q === '') return MENU_ITEMS
    return MENU_ITEMS.filter(it =>
      it.name.toLowerCase().includes(q) ||
      it.sku.toLowerCase().includes(q) ||
      it.category.toLowerCase().includes(q)
    )
  }, [itemQuery])

  const filteredCategories = useMemo(() => {
    const q = catQuery.trim().toLowerCase()
    if (q === '') return CATEGORIES
    return CATEGORIES.filter(c => c.toLowerCase().includes(q))
  }, [catQuery])

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {scopes.map((scope) => {
          const isSelected = state.scope === scope.id
          return (
            <button
              key={scope.id}
              onClick={() => updateState({ scope: scope.id })}
              className={`
                flex flex-col items-start p-4 rounded-xl border transition-all text-left
                ${isSelected
                  ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                  : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}
              `}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <span className={`font-medium ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                  {scope.label}
                </span>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
                  {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </div>
              </div>
              <span className="text-xs text-slate-500">{scope.desc}</span>
            </button>
          )
        })}
      </div>

      {/* ── Category picker ── */}
      {state.scope === 'category' && (
        <div className="mt-4 pt-4 border-t border-slate-100 animate-in fade-in slide-in-from-top-2">
          <label className="text-sm font-medium text-slate-700 mb-2 block">Choose a category</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search categories (e.g. Hot Beverages)..."
              className="pl-9 bg-slate-50"
              value={catQuery}
              onChange={(e) => setCatQuery(e.target.value)}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {filteredCategories.length === 0 ? (
              <p className="text-sm text-slate-400 py-2">No categories match “{catQuery.trim()}”.</p>
            ) : (
              filteredCategories.map(cat => {
                const isSel = state.category === cat
                return (
                  <button
                    key={cat}
                    onClick={() => updateState({ category: cat })}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] border transition-all ${
                      isSel ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {isSel && <Check className="h-3.5 w-3.5" />}
                    {cat}
                  </button>
                )
              })
            )}
          </div>
        </div>
      )}

      {/* ── Specific items picker (multi-select) ── */}
      {state.scope === 'items' && (
        <div className="mt-4 pt-4 border-t border-slate-100 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">Search and select items</label>
            <span className="text-xs font-medium text-slate-500">
              {selected.length} selected
            </span>
          </div>

          {/* Selected chips */}
          {selected.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-3">
              {selected.map(name => (
                <span key={name} className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium">
                  {name}
                  <button
                    type="button"
                    onClick={() => toggleItem(name)}
                    aria-label={`Remove ${name}`}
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

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search by item name, SKU or category..."
              className="pl-9 bg-slate-50"
              value={itemQuery}
              onChange={(e) => setItemQuery(e.target.value)}
            />
          </div>

          {/* Results */}
          <div className="mt-3 max-h-64 overflow-y-auto rounded-lg border border-slate-200 divide-y divide-slate-100">
            {filteredItems.length === 0 ? (
              <div className="p-4 text-center text-sm text-slate-500">
                No items match “{itemQuery.trim()}”.
              </div>
            ) : (
              filteredItems.map(item => {
                const isSel = selected.includes(item.name)
                return (
                  <button
                    key={item.sku}
                    type="button"
                    onClick={() => toggleItem(item.name)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors ${
                      isSel ? 'bg-blue-50/60' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`h-5 w-5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                        isSel ? 'bg-blue-500 border-blue-500' : 'border-slate-300 bg-white'
                      }`}>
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

          {selected.length === 0 && (
            <p className="mt-2 text-xs text-slate-400">Tip: you can select as many items as you like.</p>
          )}
        </div>
      )}
    </div>
  )
}
