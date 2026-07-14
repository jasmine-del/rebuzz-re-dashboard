import React from "react"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { OfferState, SectionId, isSectionComplete, sectionSummary } from "@/lib/offerBuilder"
import { CheckCircle2, Circle, Wand2, PartyPopper } from "lucide-react"

import { DiscountSection } from "./section-1-discount"
import { DetailsSection } from "./section-2-details"
import { ItemsSection } from "./section-3-items"
import { AudienceSection } from "./section-4-audience"
import { ScheduleSection } from "./section-5-schedule"
import { ChannelsSection } from "./section-6-channels"

interface Props {
  state: OfferState
  updateState: (updates: Partial<OfferState>) => void
  openSection: string
  setOpenSection: (val: string) => void
}

export function AccordionShell({ state, updateState, openSection, setOpenSection }: Props) {
  const sections: { id: SectionId; title: string; Component: React.FC<any> }[] = [
    { id: 'offer', title: "What's the discount?", Component: DiscountSection },
    { id: 'basic', title: "Offer details", Component: DetailsSection },
    { id: 'product', title: "Which items?", Component: ItemsSection },
    { id: 'audience', title: "Who gets it?", Component: AudienceSection },
    { id: 'schedule', title: "When does it run?", Component: ScheduleSection },
    { id: 'channels', title: "How do customers hear about it?", Component: ChannelsSection },
  ]

  // Progress calculation
  const completedCount = sections.filter(s => isSectionComplete(s.id, state)).length
  const pct = Math.round((completedCount / sections.length) * 100)
  const remaining = sections.length - completedCount
  const allDone = remaining === 0

  return (
    <div className="space-y-4">
      {/* Build-your-offer banner */}
      <div className={`rounded-2xl border p-5 mb-6 shadow-sm transition-colors duration-500 ${
        allDone ? "border-emerald-200 bg-gradient-to-br from-emerald-50 to-white" : "border-slate-200 bg-gradient-to-br from-white to-slate-50"
      }`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`h-11 w-11 shrink-0 rounded-xl flex items-center justify-center shadow-md ${
              allDone ? "bg-gradient-to-br from-emerald-500 to-green-600 shadow-emerald-500/20" : "bg-gradient-to-br from-[#2F6BED] to-indigo-600 shadow-blue-500/20"
            }`}>
              {allDone ? <PartyPopper className="h-5 w-5 text-white" /> : <Wand2 className="h-5 w-5 text-white" />}
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-slate-900 leading-tight">Build your offer</h3>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                {allDone
                  ? "All steps complete — ready to publish 🎉"
                  : `${remaining} step${remaining === 1 ? "" : "s"} left to launch your campaign`}
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className={`text-2xl font-bold leading-none ${allDone ? "text-emerald-600" : "text-slate-900"}`}>{pct}%</div>
            <div className="text-[11px] font-medium text-slate-400 mt-1">{completedCount}/{sections.length} done</div>
          </div>
        </div>

        {/* Segmented, per-step progress */}
        <div className="mt-4 flex items-center gap-1.5">
          {sections.map((s) => {
            const done = isSectionComplete(s.id, state)
            const active = openSection === s.id
            return (
              <div
                key={s.id}
                title={s.title}
                className={`h-2 flex-1 rounded-full transition-all duration-500 ${
                  done
                    ? "bg-gradient-to-r from-emerald-400 to-emerald-500"
                    : active
                      ? "bg-blue-200"
                      : "bg-slate-200"
                }`}
              />
            )
          })}
        </div>
      </div>

      <Accordion 
        type="single" 
        collapsible 
        value={openSection} 
        onValueChange={setOpenSection}
        className="space-y-4"
      >
        {sections.map((sec) => {
          const isOpen = openSection === sec.id
          const isDone = isSectionComplete(sec.id, state)
          const summary = sectionSummary(sec.id, state)

          return (
            <AccordionItem 
              key={sec.id} 
              value={sec.id} 
              className={`
                border rounded-2xl overflow-hidden transition-all duration-300
                ${isOpen 
                  ? 'border-blue-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-blue-50' 
                  : 'border-slate-200 bg-white hover:border-slate-300'}
              `}
            >
              <AccordionTrigger 
                className={`
                  px-6 py-5 hover:no-underline transition-colors
                  ${isOpen ? 'bg-gradient-to-b from-[#F2F7FF] to-white' : ''}
                `}
              >
                <div className="flex items-center gap-4 text-left w-full pr-4">
                  <div className="shrink-0 flex items-center justify-center w-5">
                    {isDone && !isOpen ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : isOpen ? (
                      <div className="w-3 h-3 rounded-full bg-[#2F6BED] ring-4 ring-blue-100" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300" />
                    )}
                  </div>
                  
                  <div className="flex flex-col min-w-0">
                    <h3 className={`font-semibold text-[15px] ${isOpen ? 'text-[#2F6BED]' : 'text-slate-800'}`}>
                      {sec.title}
                    </h3>
                    {!isOpen && summary && (
                      <p className="text-[13px] text-slate-500 truncate max-w-[280px] sm:max-w-[400px] mt-0.5">
                        {summary}
                      </p>
                    )}
                  </div>
                </div>
              </AccordionTrigger>

              <AccordionContent className="px-6 pb-6 pt-2 bg-white">
                <sec.Component state={state} updateState={updateState} />
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}
