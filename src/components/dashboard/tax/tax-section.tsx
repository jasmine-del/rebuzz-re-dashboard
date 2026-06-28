"use client"

import { TaxOverviewBanner } from "./tax-overview-banner"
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
import { MonthlyTaxTrend } from "./monthly-tax-trend"
import { VatInputOutputTrend } from "./vat-input-output-trend"
import { UnclaimedInputVat } from "./unclaimed-input-vat"
import { TdsReceivable } from "./tds-receivable"
import { ExemptPurchaseImpact } from "./exempt-purchase-impact"
import { TaxBillComparison } from "./tax-bill-comparison"

function SectionHeading({ label, color = "from-indigo-500" }: { label: string; color?: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className={`h-5 w-1 rounded-full bg-gradient-to-b ${color} to-transparent`} />
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">{label}</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
        </div>
    )
}

export function TaxSection() {
    return (
        <div className="space-y-12">

            {/* OVERVIEW BANNER */}
            <TaxOverviewBanner />

            {/* GROUP A: SALES / CONSUMPTION TAX (VAT) */}
            <section className="space-y-6">
                <SectionHeading label="Sales & Consumption Tax (VAT)" color="from-indigo-500" />

                {/* KPI Cards */}
                <TaxKPIs />

                {/* Monthly Trend + Bill Comparison */}
                <div className="grid gap-4 lg:grid-cols-2">
                    <MonthlyTaxTrend />
                    <TaxBillComparison />
                </div>

                {/* Input vs Output VAT Trend */}
                <VatInputOutputTrend />

                {/* Collected vs Remitted */}
                <div className="grid gap-4 lg:grid-cols-2">
                    <TaxCollectedRemitted />
                </div>

                {/* Taxable/Exempt Split + Tax by Category */}
                <div className="grid gap-4 lg:grid-cols-2">
                    <TaxableExemptSplit />
                    <TaxByCategory />
                </div>

                {/* Rate Breakdown + Liability Tracker */}
                <div className="grid gap-4 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <TaxRateBreakdown />
                    </div>
                    <div className="flex flex-col gap-4">
                        <LiabilityRemittanceTracker />
                    </div>
                </div>

                {/* Unclaimed Input VAT + Exempt Purchase Impact + TDS Receivable */}
                <div className="grid gap-4 lg:grid-cols-3">
                    <UnclaimedInputVat />
                    <ExemptPurchaseImpact />
                    <TdsReceivable />
                </div>

                {/* Filing Calendar + Tax on Refunds */}
                <div className="grid gap-4 lg:grid-cols-2">
                    <FilingCalendar />
                    <TaxOnRefunds />
                </div>
            </section>

            {/* GROUP B: BUSINESS / INCOME TAX */}
            <section className="space-y-6">
                <SectionHeading label="Business & Income Tax (Expense)" color="from-red-500" />

                <div className="grid gap-4 lg:grid-cols-2">
                    <IncomeTaxProvision />
                    <EstimatedPayments />
                </div>
            </section>

            {/* RECONCILIATION & DETAIL */}
            <section className="space-y-6">
                <SectionHeading label="Reconciliation & Detail" color="from-slate-400" />

                <div className="grid gap-4 grid-cols-1">
                    <TaxReconciliation />
                </div>

                <div className="grid gap-4 grid-cols-1">
                    <TaxAuditTable />
                </div>
            </section>

            {/* FOOTNOTE */}
            <div className="pt-4 pb-4 text-center">
                <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    * Disclaimer: Tax rules, rates, and reporting requirements vary by jurisdiction.
                    The figures shown on this dashboard are for internal tracking and business management purposes only.
                    Always consult with a certified public accountant or tax professional before making official filings or payments.
                </p>
            </div>
        </div>
    )
}
