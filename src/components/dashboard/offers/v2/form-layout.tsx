import React from "react"
import { OfferState, SectionId, isSectionComplete } from "@/lib/offerBuilder"
import { CheckCircle2 } from "lucide-react"

import { DiscountSection } from "./section-1-discount"
import { DetailsSection } from "./section-2-details"
import { ItemsSection } from "./section-3-items"
import { AudienceSection } from "./section-4-audience"
import { ScheduleSection } from "./section-5-schedule"
import { ChannelsSection } from "./section-6-channels"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
}

export function FormLayout({ state, updateState }: Props) {
  const sections: { id: SectionId; title: string; Component: React.FC<any> }[] = [
    { id: 'offer', title: "What's the discount?", Component: DiscountSection },
    { id: 'basic', title: "Offer details", Component: DetailsSection },
    { id: 'product', title: "Which items?", Component: ItemsSection },
    { id: 'audience', title: "Who gets it?", Component: AudienceSection },
    { id: 'schedule', title: "When does it run?", Component: ScheduleSection },
    { id: 'channels', title: "How do customers hear about it?", Component: ChannelsSection },
  ]

  return (
    <div className="space-y-8 pb-8">
      {sections.map((sec, index) => {
        const isDone = isSectionComplete(sec.id, state)
        return (
          <div 
            key={sec.id} 
            id={`section-${sec.id}`}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
          >
            <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                )}
              </div>
              <h2 className="text-lg font-bold text-slate-800">{sec.title}</h2>
            </div>
            <div className="p-6">
              <sec.Component state={state} updateState={updateState} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
