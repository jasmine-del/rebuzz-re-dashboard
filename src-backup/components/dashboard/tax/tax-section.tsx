"use client"

import { TaxKPIs } from "./tax-kpis"
import { TaxCollectedRemitted } from "./tax-collected-remitted"
import { TaxableExemptSplit } from "./taxable-exempt-split"
import { TaxByCategory } from "./tax-by-category"
import { TaxRateBreakdown } from "./tax-rate-breakdown"
import { LiabilityRemittanceTracker } from "./liability-remittance-tracker"
import { FilingCalendar } from "./filing-calendar"
import { TaxOnRefunds } from "./tax-on-refunds"
import { IncomeTaxProvision } from "./income-tax-provision"
import { EstimatedPayments } from "./estimated-payments"
import { TaxReconciliation } from "./tax-reconciliation"
import { TaxAuditTable } from "./tax-audit-table"

export function TaxSection() {
    return (
        <div className="space-y-12">
            
            {/* GROUP A: SALES / CONSUMPTION TAX (VAT) */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide">Sales & Consumption Tax (Liability)</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                </div>
                
                <TaxKPIs />

                <div className="grid gap-4 lg:grid-cols-2">
                    <TaxCollectedRemitted />
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <TaxableExemptSplit />
                    <TaxByCategory />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <TaxRateBreakdown />
                    </div>
                    <div className="flex flex-col gap-4">
                        <LiabilityRemittanceTracker />
                    </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <FilingCalendar />
                    <TaxOnRefunds />
                </div>
            </section>

            {/* GROUP B: BUSINESS / INCOME TAX */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide">Business & Income Tax (Expense)</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <IncomeTaxProvision />
                    <EstimatedPayments />
                </div>
            </section>

            {/* RECONCILIATION & DETAIL */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide">Reconciliation & Detail</h3>
                    <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                </div>

                <div className="grid gap-4 grid-cols-1">
                    <TaxReconciliation />
                </div>

                <div className="grid gap-4 grid-cols-1">
                    <TaxAuditTable />
                </div>
            </section>

            {/* FOOTNOTE */}
            <div className="pt-8 pb-4 text-center">
                <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    * Disclaimer: Tax rules, rates, and reporting requirements vary by jurisdiction. 
                    The figures shown on this dashboard are for internal tracking and business management purposes only. 
                    Always consult with a certified public accountant or tax professional before making official filings or payments.
                </p>
            </div>
        </div>
    )
}
