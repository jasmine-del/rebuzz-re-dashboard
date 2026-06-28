"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { generatePromoCode, type OfferFormState, type OfferType } from "@/lib/offers-data"
import { cn } from "@/lib/utils"
import { RefreshCw } from "lucide-react"

interface OfferBasicInfoProps {
  state: OfferFormState
  activeType: OfferType | undefined
  onChange: (updates: Partial<OfferFormState>) => void
}

export function OfferBasicInfo({ state, activeType, onChange }: OfferBasicInfoProps) {
  const handleGenerateCode = () => {
    onChange({ promoCode: generatePromoCode() })
  }

  const valuePlaceholder = () => {
    switch (state.discountType) {
      case "percentage": return "e.g. 20"
      case "flat": return "e.g. 100"
      case "free_item": return "Item name"
      case "points_multiplier": return "e.g. 3"
    }
  }

  const valueSuffix = () => {
    switch (state.discountType) {
      case "percentage": return "%"
      case "flat": return "Rs."
      case "free_item": return ""
      case "points_multiplier": return "×"
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Basic Information</h3>
        <p className="text-sm text-slate-500 mt-0.5">Set up your campaign details and promo code</p>
      </div>

      {/* Campaign Name */}
      <div className="space-y-2">
        <Label htmlFor="campaign-name" className="text-sm font-medium">Campaign Name</Label>
        <Input
          id="campaign-name"
          placeholder="e.g. Summer Coffee Blast, Dashain Special 2083"
          value={state.campaignName}
          onChange={(e) => onChange({ campaignName: e.target.value })}
          className="h-11"
        />
      </div>

      {/* Discount Type + Value row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium">Discount Type</Label>
          <Select value={state.discountType} onValueChange={(v) => onChange({ discountType: v as OfferFormState["discountType"] })}>
            <SelectTrigger className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="percentage">Percentage (%)</SelectItem>
              <SelectItem value="flat">Flat Amount (Rs.)</SelectItem>
              <SelectItem value="free_item">Free Item</SelectItem>
              <SelectItem value="points_multiplier">Points Multiplier</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {activeType?.showFields.value && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Value</Label>
            <div className="relative">
              <Input
                id="discount-value"
                type={state.discountType === "free_item" ? "text" : "number"}
                placeholder={valuePlaceholder()}
                value={state.discountValue}
                onChange={(e) => onChange({ discountValue: e.target.value })}
                className="h-11 pr-10"
              />
              {valueSuffix() && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
                  {valueSuffix()}
                </span>
              )}
            </div>
          </div>
        )}

        {activeType?.showFields.maxCap && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Max Cap</Label>
            <div className="relative">
              <Input
                id="max-cap"
                type="number"
                placeholder="e.g. 500"
                value={state.maxCap}
                onChange={(e) => onChange({ maxCap: e.target.value })}
                className="h-11 pr-10"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
                Rs.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Min Order + Promo Code row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {activeType?.showFields.minOrder && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Min. Order Value</Label>
            <div className="relative">
              <Input
                id="min-order"
                type="number"
                placeholder="e.g. 300"
                value={state.minOrderValue}
                onChange={(e) => onChange({ minOrderValue: e.target.value })}
                className="h-11 pr-10"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
                Rs.
              </span>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label className="text-sm font-medium">Promo Code</Label>
          <div className="flex gap-2">
            <div className="flex rounded-lg border border-slate-200 overflow-hidden flex-1">
              <button
                onClick={() => {
                  onChange({ promoCodeMode: "auto" })
                  handleGenerateCode()
                }}
                className={cn(
                  "px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap",
                  state.promoCodeMode === "auto"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                )}
              >
                Auto
              </button>
              <button
                onClick={() => onChange({ promoCodeMode: "custom" })}
                className={cn(
                  "px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap",
                  state.promoCodeMode === "custom"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                )}
              >
                Custom
              </button>
              <Input
                id="promo-code"
                placeholder={state.promoCodeMode === "auto" ? "Click generate →" : "YOUR-CODE"}
                value={state.promoCode}
                onChange={(e) => onChange({ promoCode: e.target.value.toUpperCase() })}
                readOnly={state.promoCodeMode === "auto"}
                className="h-auto border-0 rounded-none focus-visible:ring-0 font-mono text-sm tracking-wider"
              />
            </div>
            {state.promoCodeMode === "auto" && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleGenerateCode}
                className="h-11 px-3"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Uses per customer */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Uses Per Customer</Label>
        <div className="flex flex-wrap gap-2">
          {([
            { value: "unlimited", label: "Unlimited" },
            { value: "once", label: "1-Time Only" },
            { value: "custom", label: "Custom" },
          ] as const).map((opt) => (
            <button
              key={opt.value}
              onClick={() => onChange({ usesPerCustomer: opt.value })}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border",
                state.usesPerCustomer === opt.value
                  ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              )}
            >
              {opt.label}
            </button>
          ))}
          {state.usesPerCustomer === "custom" && (
            <Input
              type="number"
              placeholder="Count"
              value={state.customUsesCount}
              onChange={(e) => onChange({ customUsesCount: e.target.value })}
              className="w-24 h-10"
            />
          )}
        </div>
      </div>
    </div>
  )
}
