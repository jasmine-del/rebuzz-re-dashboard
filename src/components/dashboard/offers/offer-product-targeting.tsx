"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  productCategories,
  productItems,
  type OfferFormState,
  type OfferType,
} from "@/lib/offers-data"
import { cn } from "@/lib/utils"
import { Search, X, Plus, Minus } from "lucide-react"

interface OfferProductTargetingProps {
  state: OfferFormState
  activeType: OfferType | undefined
  onChange: (updates: Partial<OfferFormState>) => void
}

export function OfferProductTargeting({ state, activeType, onChange }: OfferProductTargetingProps) {
  const [productSearch, setProductSearch] = useState("")
  const [showDropdown, setShowDropdown] = useState(false)

  const filteredProducts = productItems.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) &&
      !state.selectedProducts.includes(p.id) &&
      !state.excludedProducts.includes(p.id)
  )

  const toggleCategory = (cat: string) => {
    const cats = state.selectedCategories.includes(cat)
      ? state.selectedCategories.filter((c) => c !== cat)
      : [...state.selectedCategories, cat]
    onChange({ selectedCategories: cats })
  }

  const addProduct = (id: string) => {
    onChange({ selectedProducts: [...state.selectedProducts, id] })
    setProductSearch("")
    setShowDropdown(false)
  }

  const removeProduct = (id: string) => {
    onChange({ selectedProducts: state.selectedProducts.filter((p) => p !== id) })
  }

  const toggleExclude = (id: string) => {
    if (state.excludedProducts.includes(id)) {
      onChange({ excludedProducts: state.excludedProducts.filter((p) => p !== id) })
    } else {
      onChange({
        excludedProducts: [...state.excludedProducts, id],
        selectedProducts: state.selectedProducts.filter((p) => p !== id),
      })
    }
  }

  const removeExcluded = (id: string) => {
    onChange({ excludedProducts: state.excludedProducts.filter((p) => p !== id) })
  }

  const addComboItem = (productId: string) => {
    if (!state.comboItems.find((c) => c.productId === productId)) {
      onChange({ comboItems: [...state.comboItems, { productId, quantity: 1 }] })
    }
    setProductSearch("")
    setShowDropdown(false)
  }

  const updateComboQty = (productId: string, delta: number) => {
    onChange({
      comboItems: state.comboItems.map((c) =>
        c.productId === productId ? { ...c, quantity: Math.max(1, c.quantity + delta) } : c
      ),
    })
  }

  const removeComboItem = (productId: string) => {
    onChange({ comboItems: state.comboItems.filter((c) => c.productId !== productId) })
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Product / Combo Targeting</h3>
        <p className="text-sm text-slate-500 mt-0.5">Choose which products this offer applies to</p>
      </div>

      {/* Scope selector */}
      <div className="flex flex-wrap gap-2">
        {([
          { value: "all", label: "All Products", icon: "📋" },
          { value: "category", label: "Specific Category", icon: "📂" },
          { value: "items", label: "Specific Items", icon: "🎯" },
          ...(activeType?.showFields.comboBuilder ? [{ value: "combo", label: "Custom Combo", icon: "📦" }] : []),
        ] as const).map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange({ productScope: opt.value as OfferFormState["productScope"] })}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border",
              state.productScope === opt.value
                ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20"
                : "bg-white text-slate-600 border-slate-200 hover:border-blue-200 hover:bg-blue-50/50"
            )}
          >
            <span>{opt.icon}</span>
            {opt.label}
          </button>
        ))}
      </div>

      {/* Category chips */}
      {state.productScope === "category" && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">Select Categories</Label>
          <div className="flex flex-wrap gap-2">
            {productCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                  state.selectedCategories.includes(cat)
                    ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-violet-200 hover:bg-violet-50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Product search (for items and combo) */}
      {(state.productScope === "items" || state.productScope === "combo") && (
        <div className="space-y-3">
          <Label className="text-sm font-medium">
            {state.productScope === "combo" ? "Add Items to Combo" : "Search Products"}
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search products by name..."
              value={productSearch}
              onChange={(e) => {
                setProductSearch(e.target.value)
                setShowDropdown(e.target.value.length > 0)
              }}
              onFocus={() => productSearch.length > 0 && setShowDropdown(true)}
              className="pl-10 h-11"
            />
            {showDropdown && filteredProducts.length > 0 && (
              <div className="absolute z-20 w-full mt-1 bg-white rounded-xl border border-slate-200 shadow-xl max-h-48 overflow-auto">
                {filteredProducts.slice(0, 8).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => state.productScope === "combo" ? addComboItem(p.id) : addProduct(p.id)}
                    className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 text-sm transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-700">{p.name}</span>
                      <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{p.category}</span>
                    </div>
                    <span className="text-slate-500 text-xs">Rs. {p.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Selected products (items mode) */}
          {state.productScope === "items" && state.selectedProducts.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Included</p>
              <div className="flex flex-wrap gap-2">
                {state.selectedProducts.map((id) => {
                  const p = productItems.find((pi) => pi.id === id)
                  if (!p) return null
                  return (
                    <span key={id} className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium border border-emerald-200">
                      {p.name}
                      <button onClick={() => toggleExclude(id)} className="hover:text-red-600 transition-colors" title="Exclude instead">
                        ↕
                      </button>
                      <button onClick={() => removeProduct(id)} className="hover:text-red-600 transition-colors">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          {/* Excluded products */}
          {state.excludedProducts.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-red-500 uppercase tracking-wider">Excluded</p>
              <div className="flex flex-wrap gap-2">
                {state.excludedProducts.map((id) => {
                  const p = productItems.find((pi) => pi.id === id)
                  if (!p) return null
                  return (
                    <span key={id} className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 px-3 py-1.5 rounded-full text-sm font-medium border border-red-200">
                      {p.name}
                      <button onClick={() => removeExcluded(id)} className="hover:text-slate-600 transition-colors">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          {/* Combo builder */}
          {state.productScope === "combo" && state.comboItems.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Combo Items</p>
              <div className="space-y-2">
                {state.comboItems.map((ci) => {
                  const p = productItems.find((pi) => pi.id === ci.productId)
                  if (!p) return null
                  return (
                    <div key={ci.productId} className="flex items-center justify-between bg-violet-50 rounded-xl px-4 py-3 border border-violet-200">
                      <div>
                        <span className="text-sm font-medium text-slate-700">{p.name}</span>
                        <span className="text-xs text-slate-400 ml-2">Rs. {p.price}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => updateComboQty(ci.productId, -1)}>
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-semibold w-6 text-center">{ci.quantity}</span>
                        <Button variant="outline" size="sm" className="h-7 w-7 p-0" onClick={() => updateComboQty(ci.productId, 1)}>
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-red-400 hover:text-red-600" onClick={() => removeComboItem(ci.productId)}>
                          <X className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Combo Price</Label>
                <div className="relative w-40">
                  <Input
                    type="number"
                    placeholder="e.g. 350"
                    value={state.comboPrice}
                    onChange={(e) => onChange({ comboPrice: e.target.value })}
                    className="h-10 pr-10"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">Rs.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* B1G1F rule */}
      {activeType?.showFields.b1g1fRule && (
        <div className="space-y-3 p-4 bg-amber-50 rounded-xl border border-amber-200">
          <Label className="text-sm font-semibold text-amber-800">🎁 B1G1F Rule</Label>
          <div className="flex flex-wrap gap-2">
            {([
              { value: "same", label: "Same Item Free" },
              { value: "cheapest", label: "Cheapest Item Free" },
              { value: "specific", label: "Specific Item Free" },
            ] as const).map((rule) => (
              <button
                key={rule.value}
                onClick={() => onChange({ b1g1fRule: rule.value })}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all border",
                  state.b1g1fRule === rule.value
                    ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                    : "bg-white text-amber-700 border-amber-300 hover:bg-amber-100"
                )}
              >
                {rule.label}
              </button>
            ))}
          </div>
          {state.b1g1fRule === "specific" && (
            <div className="mt-2">
              <Input
                placeholder="Search for the free item..."
                value={state.b1g1fSpecificItem}
                onChange={(e) => onChange({ b1g1fSpecificItem: e.target.value })}
                className="bg-white"
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
