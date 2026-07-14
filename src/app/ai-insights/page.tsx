import { AIInsightsSection } from "@/components/dashboard/ai-insights/ai-insights-section"
import { Sparkles } from "lucide-react"

export default function AIInsightsPage() {
    return (
        <div className="flex-1 space-y-6 p-8 pt-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">AI Insights</h2>
                    <p className="text-slate-500 mt-1 flex items-center gap-2">
                        Smart suggestions to grow revenue, fix slow items, and optimise every hour.
                        <Sparkles className="w-4 h-4 text-violet-500" />
                    </p>
                </div>
            </div>
            <AIInsightsSection />
        </div>
    )
}
