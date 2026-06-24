import React from "react"
import { OfferState } from "@/lib/offerBuilder"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function ItemsSection({ state, updateState }: Props) {
  const scopes = [
    { id: 'all', label: 'All items', desc: 'Applies to entire menu' },
    { id: 'category', label: 'A category', desc: 'e.g. Hot Beverages' },
    { id: 'items', label: 'Specific items', desc: 'Select individual items' },
  ] as const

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

      {state.scope === 'category' && (
        <div className="mt-4 pt-4 border-t border-slate-100 animate-in fade-in slide-in-from-top-2">
          <label className="text-sm font-medium text-slate-700 mb-2 block">Choose a category</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input placeholder="Search categories (e.g. Hot Beverages)..." className="pl-9 bg-slate-50" />
          </div>
        </div>
      )}

      {state.scope === 'items' && (
        <div className="mt-4 pt-4 border-t border-slate-100 animate-in fade-in slide-in-from-top-2">
          <label className="text-sm font-medium text-slate-700 mb-2 block">Search and select items</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input placeholder="Search by item name or SKU..." className="pl-9 bg-slate-50" />
          </div>
          <div className="mt-3 p-4 border border-dashed border-slate-200 rounded-lg text-center text-sm text-slate-500 bg-slate-50">
            No items selected yet. Search above to add items.
          </div>
        </div>
      )}
    </div>
  )
}
