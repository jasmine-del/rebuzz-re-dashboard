import React from "react"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { OfferState, SectionId, isSectionComplete, sectionSummary } from "@/lib/offerBuilder"
import { CheckCircle2, Circle } from "lucide-react"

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

  return (
    <div className="space-y-4">
      {/* Progress header */}
      <div className="flex items-center justify-between mb-2 px-1">
        <h3 className="text-sm font-semibold text-slate-800">Build your offer</h3>
        <span className="text-xs font-medium text-slate-500">{completedCount} of 6 done</span>
      </div>
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-6">
        <div 
          className="h-full bg-blue-500 rounded-full transition-all duration-500"
          style={{ width: `${(completedCount / 6) * 100}%` }}
        />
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
