"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { 
  OfferState, 
  INITIAL_STATE, 
  SectionId,
  isSectionComplete
} from "@/lib/offerBuilder"

import { TemplateHero } from "@/components/dashboard/offers/v2/template-hero"
import { AccordionShell } from "@/components/dashboard/offers/v2/accordion-shell"
import { Sidebar } from "@/components/dashboard/offers/v2/sidebar"

export default function CreateOfferPage() {
  const [state, setState] = useState<OfferState>(INITIAL_STATE)
  // Track which accordion section is open. Default to the first one 'offer'
  const [openSection, setOpenSection] = useState<string>("offer")

  const updateState = (updates: Partial<OfferState>) => {
    setState((prev) => ({ ...prev, ...updates }))
  }

  const handleSelectTemplate = (template: Partial<OfferState>) => {
    // Start each template from a clean base so unrelated fields (e.g. a festival
    // from a previous "Festival offer") never carry over to the next offer type.
    const newState = { ...INITIAL_STATE, ...template }
    setState(newState)
    // Find first incomplete section
    const sections: SectionId[] = ['offer', 'basic', 'product', 'audience', 'schedule', 'channels']
    const firstIncomplete = sections.find(s => !isSectionComplete(s, newState))
    setOpenSection(firstIncomplete ?? "")
  }

  return (
    <div className="min-h-screen bg-[#EEF1F7] font-sans pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-slate-500 hover:text-slate-900">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Dashboard
            </Link>
          </Button>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#2F6BED] flex items-center justify-center font-bold text-white shadow-sm shadow-blue-500/20">
              R
            </div>
            <div>
              <h1 className="text-[16px] font-bold text-slate-900 leading-tight">Create Offer</h1>
              <p className="text-[12px] text-slate-500 leading-tight">Rebuzz POS Campaign Builder</p>
            </div>
          </div>
        </div>

        {/* Progress dots in header */}
        <div className="hidden md:flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-1.5">
            {['offer', 'basic', 'product', 'audience', 'schedule', 'channels'].map((secId) => {
              const isDone = isSectionComplete(secId as SectionId, state)
              return (
                <div
                  key={secId}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    isDone ? "bg-emerald-500 scale-125" : "bg-slate-200"
                  }`}
                />
              )
            })}
          </div>
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Progress</span>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-[1200px] mx-auto px-6 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_372px] gap-8 items-start">
          
          {/* Left Column (Main Builder) */}
          <div className="w-full min-w-0 pb-12">
            <TemplateHero onSelectTemplate={handleSelectTemplate} />
            
            <AccordionShell 
              state={state} 
              updateState={updateState} 
              openSection={openSection} 
              setOpenSection={setOpenSection} 
            />
          </div>

          {/* Right Column (Sidebar) */}
          <aside className="w-full lg:sticky lg:top-[90px]">
            <Sidebar 
              state={state} 
              updateState={updateState} 
              openSection={openSection} 
              setOpenSection={setOpenSection} 
            />
          </aside>

        </div>
      </main>
    </div>
  )
}
