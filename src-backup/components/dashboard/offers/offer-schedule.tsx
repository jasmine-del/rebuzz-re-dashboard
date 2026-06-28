"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { type OfferFormState } from "@/lib/offers-data"
import { cn } from "@/lib/utils"
import { Calendar, Clock, Repeat } from "lucide-react"

interface OfferScheduleProps {
  state: OfferFormState
  onChange: (updates: Partial<OfferFormState>) => void
}

export function OfferSchedule({ state, onChange }: OfferScheduleProps) {
  const activeHoursOptions = [
    { value: "all_day", label: "All Day", description: "24 hours", icon: "🌞" },
    { value: "happy_hour", label: "Happy Hour", description: "4 PM – 7 PM", icon: "🍻" },
    { value: "lunch", label: "Lunch", description: "11 AM – 2 PM", icon: "🍽️" },
    { value: "evening", label: "Evening", description: "5 PM – 9 PM", icon: "🌙" },
    { value: "custom", label: "Custom", description: "Set your own", icon: "⚙️" },
  ] as const

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Schedule & Duration</h3>
        <p className="text-sm text-slate-500 mt-0.5">When should this offer be active?</p>
      </div>

      {/* Date range */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            Start Date
          </Label>
          <Input
            id="start-date"
            type="date"
            value={state.startDate}
            onChange={(e) => onChange({ startDate: e.target.value })}
            className="h-11"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            End Date
          </Label>
          <Input
            id="end-date"
            type="date"
            value={state.endDate}
            onChange={(e) => onChange({ endDate: e.target.value })}
            className="h-11"
          />
        </div>
      </div>

      {/* Active hours */}
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          Active Hours
        </Label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {activeHoursOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onChange({ activeHours: opt.value })}
              className={cn(
                "flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-200 text-center",
                state.activeHours === opt.value
                  ? "border-blue-500 bg-blue-50 shadow-md shadow-blue-500/10"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
              )}
            >
              <span className="text-lg mb-1">{opt.icon}</span>
              <span className={cn(
                "text-xs font-semibold",
                state.activeHours === opt.value ? "text-blue-700" : "text-slate-700"
              )}>
                {opt.label}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">{opt.description}</span>
            </button>
          ))}
        </div>

        {state.activeHours === "custom" && (
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 animate-in slide-in-from-top-2 duration-200">
            <div className="space-y-1.5">
              <Label className="text-xs">From</Label>
              <Input
                type="time"
                value={state.customStartTime}
                onChange={(e) => onChange({ customStartTime: e.target.value })}
                className="h-9 w-32"
              />
            </div>
            <span className="text-slate-400 mt-5">—</span>
            <div className="space-y-1.5">
              <Label className="text-xs">To</Label>
              <Input
                type="time"
                value={state.customEndTime}
                onChange={(e) => onChange({ customEndTime: e.target.value })}
                className="h-9 w-32"
              />
            </div>
          </div>
        )}
      </div>

      {/* Recurrence */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-1.5">
            <Repeat className="h-3.5 w-3.5 text-slate-400" />
            Recurrence
          </Label>
          <Select
            value={state.recurrence}
            onValueChange={(v) => onChange({ recurrence: v as OfferFormState["recurrence"] })}
          >
            <SelectTrigger className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one_time">One-time</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="every_birthday">Every Birthday</SelectItem>
              <SelectItem value="every_festival">Every Festival</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Total Usage Cap</Label>
          <div className="flex items-center gap-3">
            {!state.unlimitedUsage && (
              <Input
                type="number"
                placeholder="e.g. 500"
                value={state.totalUsageCap}
                onChange={(e) => onChange({ totalUsageCap: e.target.value })}
                className="h-11 flex-1"
              />
            )}
            <div className="flex items-center gap-2">
              <Switch
                id="unlimited-usage"
                checked={state.unlimitedUsage}
                onCheckedChange={(checked) => onChange({ unlimitedUsage: checked })}
              />
              <label htmlFor="unlimited-usage" className="text-sm text-slate-600 cursor-pointer whitespace-nowrap">
                Unlimited
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
