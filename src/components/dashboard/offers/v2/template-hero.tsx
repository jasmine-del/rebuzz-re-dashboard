import React from "react"
import { Sparkles } from "lucide-react"
import { OfferState, TEMPLATES, INITIAL_STATE } from "@/lib/offerBuilder"

interface TemplateHeroProps {
  onSelectTemplate: (template: Partial<OfferState>) => void
}

export function TemplateHero({ onSelectTemplate }: TemplateHeroProps) {
  const templates = [
    {
      id: "welcome",
      emoji: "👋",
      title: "Sign up offer",
      desc: "For new customers",
    },
    {
      id: "loyalty",
      emoji: "⭐",
      title: "Reward loyalty",
      desc: "Bonus points",
    },
    {
      id: "festival",
      emoji: "🪁",
      title: "Festival offer",
      desc: "Calendar special",
    },
    {
      id: "combo",
      emoji: "🍔",
      title: "Combo discount",
      desc: "Menu bundle",
    },
    {
      id: "b1g1f",
      emoji: "👯",
      title: "Buy 1 Get 1",
      desc: "B1G1F deal",
    },
    {
      id: "birthday",
      emoji: "🎂",
      title: "Birthday offer",
      desc: "Free treat",
    },
  ]

  return (
    <div className="bg-white rounded-2xl p-6 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] border border-slate-200 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-amber-500" />
        <h2 className="text-sm font-semibold text-slate-700">Start from a ready-made offer</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {templates.map((tpl) => (
          <button
            key={tpl.id}
            onClick={() => onSelectTemplate(TEMPLATES[tpl.id] || INITIAL_STATE)}
            className="flex flex-col items-start p-3 text-left rounded-xl transition-all duration-200 hover:-translate-y-0.5 border border-slate-200 hover:border-blue-400 hover:shadow-md hover:shadow-blue-500/10 bg-gradient-to-b from-white to-slate-50/50"
          >
            <span className="text-2xl mb-2">{tpl.emoji}</span>
            <span className="font-semibold text-[12px] sm:text-[13px] text-slate-900 leading-tight mb-0.5">{tpl.title}</span>
            <span className="text-[10px] sm:text-[11px] text-slate-500 leading-tight">{tpl.desc}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
