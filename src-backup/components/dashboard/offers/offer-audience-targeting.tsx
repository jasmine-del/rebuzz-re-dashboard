"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  audienceSegments,
  triggerDefinitions,
  customerSearchData,
  type OfferFormState,
} from "@/lib/offers-data"
import { cn } from "@/lib/utils"
import { Search, X, AlertTriangle } from "lucide-react"

interface OfferAudienceTargetingProps {
  state: OfferFormState
  onChange: (updates: Partial<OfferFormState>) => void
}

export function OfferAudienceTargeting({ state, onChange }: OfferAudienceTargetingProps) {
  const [customerSearch, setCustomerSearch] = useState("")
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false)

  const toggleSegment = (id: string) => {
    if (id === "all") {
      onChange({ selectedSegments: ["all"] })
      return
    }
    let segs = state.selectedSegments.filter((s) => s !== "all")
    if (segs.includes(id)) {
      segs = segs.filter((s) => s !== id)
    } else {
      segs = [...segs, id]
    }
    if (segs.length === 0) segs = ["all"]
    onChange({ selectedSegments: segs })
  }

  const toggleTrigger = (id: string) => {
    if (state.enabledTriggers.includes(id)) {
      onChange({ enabledTriggers: state.enabledTriggers.filter((t) => t !== id) })
    } else {
      onChange({ enabledTriggers: [...state.enabledTriggers, id] })
    }
  }

  const updateTriggerParam = (id: string, value: number) => {
    onChange({ triggerParams: { ...state.triggerParams, [id]: value } })
  }

  const filteredCustomers = customerSearchData.filter(
    (c) =>
      (c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
        c.phone.includes(customerSearch)) &&
      !state.selectedCustomers.includes(c.id)
  )

  const addCustomer = (id: string) => {
    onChange({ selectedCustomers: [...state.selectedCustomers, id] })
    setCustomerSearch("")
    setShowCustomerDropdown(false)
  }

  const removeCustomer = (id: string) => {
    onChange({ selectedCustomers: state.selectedCustomers.filter((c) => c !== id) })
  }

  const totalEstimated = state.selectedSegments.includes("all")
    ? audienceSegments.find((s) => s.id === "all")?.estimatedCount ?? 0
    : state.selectedSegments.reduce((sum, id) => {
        const seg = audienceSegments.find((s) => s.id === id)
        return sum + (seg?.estimatedCount ?? 0)
      }, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Target Audience</h3>
          <p className="text-sm text-slate-500 mt-0.5">Select who should receive this offer</p>
        </div>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
          ~{totalEstimated.toLocaleString()} customers
        </span>
      </div>

      {/* Segment Tags */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Customer Segments</Label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {audienceSegments.map((seg) => {
            const isSelected = state.selectedSegments.includes(seg.id)
            return (
              <button
                key={seg.id}
                onClick={() => toggleSegment(seg.id)}
                className={cn(
                  "relative flex flex-col items-start p-3 rounded-xl border-2 transition-all duration-200 text-left",
                  isSelected
                    ? "border-transparent shadow-md"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                )}
                style={
                  isSelected
                    ? {
                        borderColor: seg.color,
                        backgroundColor: `${seg.color}08`,
                        boxShadow: `0 4px 14px -3px ${seg.color}25`,
                      }
                    : undefined
                }
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-sm">{seg.icon}</span>
                  <span className="text-xs font-semibold text-slate-700">{seg.label}</span>
                </div>
                <span className="text-[10px] text-slate-400 leading-tight">{seg.estimatedCount} customers</span>
                {seg.id === "churn_risk" && (
                  <span className="absolute -top-1.5 -right-1.5 flex items-center gap-0.5 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                    <AlertTriangle className="h-2.5 w-2.5" />
                    At Risk
                  </span>
                )}
                {isSelected && (
                  <div
                    className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-white text-[8px] font-bold"
                    style={{ backgroundColor: seg.color }}
                  >
                    ✓
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Trigger Checkboxes */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Trigger Rules</Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {triggerDefinitions.map((trigger) => {
            const isEnabled = state.enabledTriggers.includes(trigger.id)
            return (
              <div
                key={trigger.id}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-xl border transition-all duration-200",
                  isEnabled
                    ? "bg-blue-50/50 border-blue-200"
                    : "bg-white border-slate-200 hover:border-slate-300"
                )}
              >
                <Checkbox
                  id={`trigger-${trigger.id}`}
                  checked={isEnabled}
                  onCheckedChange={() => toggleTrigger(trigger.id)}
                  className="mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={`trigger-${trigger.id}`}
                    className="text-sm font-medium text-slate-700 cursor-pointer"
                  >
                    {trigger.label}
                  </label>
                  <p className="text-[11px] text-slate-400 mt-0.5">{trigger.description}</p>
                  {trigger.hasParameter && isEnabled && (
                    <div className="flex items-center gap-2 mt-2">
                      <Input
                        type="number"
                        value={state.triggerParams[trigger.id] ?? trigger.parameterDefault}
                        onChange={(e) => updateTriggerParam(trigger.id, Number(e.target.value))}
                        className="w-20 h-7 text-xs"
                      />
                      <span className="text-xs text-slate-500">{trigger.parameterSuffix}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Manual customer search */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Manual Customer Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search by name or phone number..."
            value={customerSearch}
            onChange={(e) => {
              setCustomerSearch(e.target.value)
              setShowCustomerDropdown(e.target.value.length > 0)
            }}
            onFocus={() => customerSearch.length > 0 && setShowCustomerDropdown(true)}
            className="pl-10 h-11"
          />
          {showCustomerDropdown && filteredCustomers.length > 0 && (
            <div className="absolute z-20 w-full mt-1 bg-white rounded-xl border border-slate-200 shadow-xl max-h-48 overflow-auto">
              {filteredCustomers.slice(0, 6).map((c) => (
                <button
                  key={c.id}
                  onClick={() => addCustomer(c.id)}
                  className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 text-sm transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-700">{c.name}</span>
                    <span className="text-xs text-slate-400">{c.phone}</span>
                    {c.isAtRisk && (
                      <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-semibold">At Risk</span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400">{c.segment}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Selected customers */}
        {state.selectedCustomers.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {state.selectedCustomers.map((id) => {
              const c = customerSearchData.find((cu) => cu.id === id)
              if (!c) return null
              return (
                <span key={id} className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  {c.name}
                  {c.isAtRisk && (
                    <AlertTriangle className="h-3 w-3 text-red-500" />
                  )}
                  <button onClick={() => removeCustomer(id)} className="hover:text-red-600 transition-colors">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
