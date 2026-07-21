"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OfferState, INITIAL_STATE, currentCode } from "@/lib/offerBuilder"

export default function CustomerPreviewPage() {
  const [state, setState] = useState<OfferState>(INITIAL_STATE)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('rebuzz-offer-builder-state')
      if (saved) {
        setState(JSON.parse(saved))
      }
    } catch (e) {
      console.error("Failed to load offer state", e)
    }
    setMounted(true)
  }, [])

  if (!mounted) return null

  const code = currentCode(state)
  const discountText = state.offer === 'percent' ? `${state.value}% OFF` : state.offer === 'rupees' ? `Rs ${state.value} OFF` : state.name || 'Special Offer'
  const itemsText = state.scope === 'all' ? 'entire menu' : state.scope === 'category' ? state.category : state.items.length > 0 ? `${state.items.length} items` : 'select items'

  return (
    <div className="min-h-screen bg-[#EEF1F7] font-sans pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-slate-500 hover:text-slate-900">
            <Link href="/offers/create">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to editing
            </Link>
          </Button>
          <div className="h-5 w-px bg-slate-200" />
          <h1 className="text-[16px] font-bold text-slate-900 leading-tight">Customer Preview</h1>
        </div>
        <Button className="bg-[#2F6BED] hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 px-8">
          Publish offer
        </Button>
      </header>

      {/* Main content */}
      <main className="max-w-[1000px] mx-auto px-6 pt-8 space-y-12">
        
        {/* Viber Preview */}
        <section>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Viber Message</h2>
          <div className="max-w-sm bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-[#7360F2] text-white p-4">
              <div className="font-bold">Rebuzz Cafe</div>
              <div className="text-xs opacity-80">Official Business Account</div>
            </div>
            <div className="p-4 space-y-3">
              <div className="w-full h-32 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                [Image placeholder]
              </div>
              <p className="text-sm text-slate-800">
                Hey there! Get <span className="font-bold">{discountText}</span> on {itemsText} today at Rebuzz Cafe.
                {state.minOrder && ` Minimum order Rs ${state.minOrder}.`}
                Use code <span className="font-bold text-[#7360F2]">{code}</span> at checkout.
              </p>
              <Button className="w-full bg-[#7360F2] hover:bg-[#5a48ce] text-white">
                Order Now
              </Button>
            </div>
          </div>
        </section>

        {/* Foodmandu / Pathao Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Foodmandu */}
          <section>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Foodmandu Listing</h2>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <div className="flex gap-4">
                <div className="w-24 h-24 bg-slate-100 rounded-lg shrink-0" />
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Rebuzz Cafe</h3>
                    <p className="text-xs text-slate-500 mt-1">Cafe, Bakery, Beverages</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-800 px-2 py-1 rounded text-xs font-bold border border-yellow-200 w-fit">
                    🏷️ {discountText} OFF
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pathao */}
          <section>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Pathao Food</h2>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-slate-100 rounded-full shrink-0" />
                <div className="flex flex-col justify-center space-y-2">
                  <h3 className="font-bold text-slate-900 text-lg">Rebuzz Cafe</h3>
                  <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 px-2 py-1 rounded text-xs font-bold w-fit">
                    {discountText} code: {code}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SMS Preview */}
        <section>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">SMS Text</h2>
          <div className="max-w-sm bg-slate-100 rounded-3xl p-4 shadow-inner border border-slate-200">
            <div className="bg-[#0B7A75] text-white text-xs text-center py-1 rounded-t-xl opacity-80 mb-2">
              Text Message
            </div>
            <div className="bg-blue-500 text-white p-3 rounded-2xl rounded-tl-sm text-sm w-[85%]">
              REBUZZ: {discountText} on {itemsText}. 
              Use code {code} at checkout. 
              {state.maxCap && ` Max discount Rs ${state.maxCap}. `}
              Valid till {state.end || 'soon'}. T&C Apply.
            </div>
          </div>
        </section>

        {/* In-store Poster */}
        <section>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">In-Store Poster (A4)</h2>
          <div className="w-[400px] h-[560px] bg-gradient-to-br from-[#2F6BED] to-[#1e4eb0] rounded-xl shadow-md p-8 flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
            <div className="absolute top-8 left-8 w-16 h-16 bg-white/20 rounded-full blur-xl" />
            <div className="absolute bottom-12 right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            
            <h1 className="text-5xl font-black mb-4 uppercase tracking-tight z-10">{state.name || 'Special Offer'}</h1>
            <div className="text-6xl font-black text-yellow-300 mb-8 z-10">{discountText}</div>
            <p className="text-xl mb-12 opacity-90 z-10">On {itemsText}</p>
            
            <div className="bg-white text-[#2F6BED] px-8 py-4 rounded-xl shadow-xl z-10">
              <div className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Use Code at Counter</div>
              <div className="text-4xl font-black font-mono tracking-widest">{code}</div>
            </div>
          </div>
        </section>

      </main>
    </div>
  )
}
