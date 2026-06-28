"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Trash2, BadgePercent } from "lucide-react"
import {
  type OfferFormState,
  type OfferTypeId,
  initialFormState,
  getOfferTypeById,
  generatePromoCode,
  offerTypes,
} from "@/lib/offers-data"
import { OfferTypeSelector } from "@/components/dashboard/offers/offer-type-selector"
import { OfferBasicInfo } from "@/components/dashboard/offers/offer-basic-info"
import { OfferProductTargeting } from "@/components/dashboard/offers/offer-product-targeting"
import { OfferAudienceTargeting } from "@/components/dashboard/offers/offer-audience-targeting"
import { OfferFestivalTargeting } from "@/components/dashboard/offers/offer-festival-targeting"
import { OfferSchedule } from "@/components/dashboard/offers/offer-schedule"
import { OfferDeliveryChannel } from "@/components/dashboard/offers/offer-delivery-channel"
import { OfferSidebar } from "@/components/dashboard/offers/offer-sidebar"

export default function CreateOfferPage() {
  const [formState, setFormState] = useState<OfferFormState>(initialFormState)

  const updateState = (updates: Partial<OfferFormState>) => {
    setFormState((prev) => ({ ...prev, ...updates }))
  }

  const handleSelectOfferType = (id: OfferTypeId) => {
    const type = getOfferTypeById(id)
    if (type) {
      updateState({
        offerType: id,
        discountType: type.discountDefault,
        // Auto-generate promo code on first type selection
        promoCode: formState.promoCode || generatePromoCode(),
        promoCodeMode: formState.promoCodeMode || "auto",
      })
    }
  }

  const activeType = getOfferTypeById(formState.offerType)

  const handleDiscard = () => {
    setFormState(initialFormState)
  }

  // Determine which sections to show based on offer type
  const showProductTargeting = activeType?.showFields.productTargeting ?? true
  const showAudience = activeType?.showFields.audienceSegments ?? true
  const showFestivals = activeType?.showFields.festivalTargeting ?? true
  const showDelivery = activeType?.showFields.deliveryChannel ?? true

  return (
    <div className="max-w-[1400px] mx-auto pt-2 pb-24 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-slate-400 hover:text-slate-600">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Dashboard
            </Link>
          </Button>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <BadgePercent className="h-4 w-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Create Campaign</h2>
              <p className="text-xs text-slate-400">Rebuzz POS Offer Builder v2</p>
            </div>
          </div>
        </div>

        {/* Step indicator */}
        <div className="hidden md:flex items-center gap-1.5">
          {[
            { n: 1, done: !!formState.offerType },
            { n: 2, done: !!formState.campaignName },
            { n: 3, done: formState.productScope !== "all" || !!formState.offerType },
            { n: 4, done: formState.selectedSegments.length > 0 },
            { n: 5, done: formState.selectedFestivals.length > 0 },
            { n: 6, done: !!formState.startDate },
            { n: 7, done: formState.selectedChannels.length > 0 },
          ].map((step) => (
            <div
              key={step.n}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                step.done ? "bg-blue-500 scale-125" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        {/* Left — Form Sections */}
        <div className="space-y-6">
          {/* Section 1: Offer Type */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <OfferTypeSelector
              selected={formState.offerType}
              onSelect={handleSelectOfferType}
            />
          </section>

          {/* Section 2: Basic Info — always show after type selected */}
          {formState.offerType && (
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-in slide-in-from-bottom-3 duration-400">
              <OfferBasicInfo
                state={formState}
                activeType={activeType}
                onChange={updateState}
              />
            </section>
          )}

          {/* Section 3: Product / Combo Targeting */}
          {formState.offerType && showProductTargeting && (
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-in slide-in-from-bottom-3 duration-400">
              <OfferProductTargeting
                state={formState}
                activeType={activeType}
                onChange={updateState}
              />
            </section>
          )}

          {/* Section 4: Target Audience */}
          {formState.offerType && showAudience && (
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-in slide-in-from-bottom-3 duration-400">
              <OfferAudienceTargeting
                state={formState}
                onChange={updateState}
              />
            </section>
          )}

          {/* Section 5: Festival Targeting */}
          {formState.offerType && showFestivals && (
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-in slide-in-from-bottom-3 duration-400">
              <OfferFestivalTargeting
                state={formState}
                onChange={updateState}
              />
            </section>
          )}

          {/* Section 6: Schedule & Duration */}
          {formState.offerType && (
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-in slide-in-from-bottom-3 duration-400">
              <OfferSchedule
                state={formState}
                onChange={updateState}
              />
            </section>
          )}

          {/* Section 7: Delivery Channel */}
          {formState.offerType && showDelivery && (
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-in slide-in-from-bottom-3 duration-400">
              <OfferDeliveryChannel
                state={formState}
                onChange={updateState}
              />
            </section>
          )}

          {/* Bottom actions */}
          {formState.offerType && (
            <div className="flex justify-end pt-4 space-x-4 border-t border-slate-200">
              <Button variant="ghost" className="text-slate-400 hover:text-red-500" onClick={handleDiscard}>
                <Trash2 className="h-4 w-4 mr-2" />
                Discard
              </Button>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 rounded-xl shadow-lg shadow-blue-500/20">
                Save & Exit
              </Button>
            </div>
          )}
        </div>

        {/* Right — Sticky Sidebar */}
        <div className="hidden lg:block">
          <div className="sticky top-6">
            <OfferSidebar
              state={formState}
              onChange={updateState}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
