"use client"

import { offerTypes, type OfferTypeId } from "@/lib/offers-data"
import { cn } from "@/lib/utils"

interface OfferTypeSelectorProps {
  selected: OfferTypeId | null
  onSelect: (id: OfferTypeId) => void
}

export function OfferTypeSelector({ selected, onSelect }: OfferTypeSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Choose Offer Type</h3>
          <p className="text-sm text-slate-500 mt-0.5">Select the type of offer you want to create</p>
        </div>
        {selected && (
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            {offerTypes.find((t) => t.id === selected)?.label}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {offerTypes.map((type) => {
          const isSelected = selected === type.id
          return (
            <button
              key={type.id}
              onClick={() => onSelect(type.id)}
              className={cn(
                "group relative flex flex-col items-center text-center p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer",
                "hover:shadow-lg hover:-translate-y-0.5",
                isSelected
                  ? "border-transparent shadow-xl scale-[1.02]"
                  : "border-slate-200 bg-white hover:border-slate-300"
              )}
              style={
                isSelected
                  ? {
                      borderColor: type.color,
                      backgroundColor: `${type.color}08`,
                      boxShadow: `0 8px 25px -5px ${type.color}30`,
                    }
                  : undefined
              }
            >
              {/* Selected check */}
              {isSelected && (
                <div
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-md animate-in zoom-in-50 duration-200"
                  style={{ backgroundColor: type.color }}
                >
                  ✓
                </div>
              )}

              {/* Icon */}
              <div
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center text-lg mb-2 transition-all duration-300",
                  isSelected ? "scale-110" : "group-hover:scale-105"
                )}
                style={{
                  backgroundColor: `${type.color}15`,
                }}
              >
                {type.icon}
              </div>

              {/* Label */}
              <span
                className={cn(
                  "text-xs font-semibold leading-tight transition-colors",
                  isSelected ? "text-slate-900" : "text-slate-600 group-hover:text-slate-800"
                )}
              >
                {type.shortLabel}
              </span>

              {/* Description (only on hover / selected) */}
              <span
                className={cn(
                  "text-[10px] leading-tight mt-1 transition-all duration-200",
                  isSelected ? "text-slate-500 opacity-100" : "text-slate-400 opacity-0 group-hover:opacity-100"
                )}
              >
                {type.description.slice(0, 40)}…
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
