import { TaxCollectedRemitted } from "@/components/dashboard/tax/tax-collected-remitted"
import { TaxableExemptSplit } from "@/components/dashboard/tax/taxable-exempt-split"
import { TaxByCategory } from "@/components/dashboard/tax/tax-by-category"
import { TaxRateBreakdown } from "@/components/dashboard/tax/tax-rate-breakdown"
import { FilingCalendar } from "@/components/dashboard/tax/filing-calendar"
import { TaxOnRefunds } from "@/components/dashboard/tax/tax-on-refunds"
import { IncomeTaxProvision } from "@/components/dashboard/tax/income-tax-provision"
import { AdvanceInstallments } from "@/components/dashboard/tax/advance-installments"
import { TaxReconciliation } from "@/components/dashboard/tax/tax-reconciliation"
import { TaxAuditTable } from "@/components/dashboard/tax/tax-audit-table"
import { VatSettlementCard } from "@/components/dashboard/tax/vat-settlement-card"
import { Vat20Summary } from "@/components/dashboard/tax/vat-20-summary"
import { TdsTracker } from "@/components/dashboard/tax/tds-tracker"
import { VatOverview } from "@/components/dashboard/tax/vat-overview"
import { TaxKPIs } from "@/components/dashboard/tax/tax-kpis"
import { WhatChanged } from "@/components/dashboard/tax/what-changed"
import { VatTrend } from "@/components/dashboard/tax/vat-trend"
import { MonthlyTaxTrend } from "@/components/dashboard/tax/monthly-tax-trend"
import { UnclaimedVat } from "@/components/dashboard/tax/unclaimed-vat"
import { NoVatPurchases } from "@/components/dashboard/tax/no-vat-purchases"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, FileText, Download } from "lucide-react"
import Link from "next/link"

export default function TaxAnalyticsPage() {
    return (
        <div className="flex flex-col gap-8 pb-8">
            {/* Top bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm sticky top-0 z-10">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" asChild className="text-slate-500 hover:text-slate-900">
                        <Link href="/">
                            <ArrowLeft className="w-4 h-4 mr-1.5" />
                            Back to Dashboard
                        </Link>
                    </Button>
                    <div className="h-6 w-px bg-slate-200 hidden md:block" />
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span>Period: <strong className="text-slate-900">Magh 2082</strong></span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="bg-white">
                        <Download className="w-4 h-4 mr-2" />
                        Generate Report
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <FileText className="w-4 h-4 mr-2" />
                        File Return
                    </Button>
                </div>
            </div>

            <div className="px-1 md:px-2 space-y-12">

                {/*  What you actually owe */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide"> What You Actually Owe</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                    </div>

                    <VatSettlementCard />
                    <TaxKPIs />
                    <WhatChanged />
                </section>

                {/*  VAT breakdown */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide"> VAT Breakdown</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <TaxCollectedRemitted />
                        <TaxableExemptSplit />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <TaxByCategory />
                        <TaxRateBreakdown />
                    </div>
                    <div className="grid gap-4 lg:grid-cols-2">
                        <VatTrend />
                        <MonthlyTaxTrend />
                    </div>

                    <VatOverview />
                </section>

                {/*  Your VAT return */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide"> Your VAT Return</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <Vat20Summary />
                        <FilingCalendar />
                    </div>
                </section>

                {/*  Other tax to handle */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide"> Other Tax to Handle</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <TdsTracker />
                        <TaxOnRefunds />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <UnclaimedVat />
                        <NoVatPurchases />
                    </div>

                </section>

                {/*  Income tax */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide"> Income Tax</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <div className="flex flex-col gap-4 w-full lg:col-span-2">
                            <IncomeTaxProvision />
                            <AdvanceInstallments />
                        </div>
                    </div>
                </section>

                {/*  Reconciliation & audit */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide"> Reconciliation & Audit</h3>
                        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                    </div>

                    <div className="grid gap-4 grid-cols-1">
                        <TaxReconciliation />
                    </div>

                    <div className="grid gap-4 grid-cols-1">
                        <TaxAuditTable />
                    </div>
                </section>
            </div>
        </div>
    )
}
