import { TablesSection } from "@/components/dashboard/tables/tables-section"
import { Sparkles } from "lucide-react"

export default function TablesPage() {
    return (
        <div className="flex-1 space-y-6 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Live Tables</h2>
                    <p className="text-slate-500 mt-1 flex items-center gap-2">
                        Manage your restaurant floor plan and view AI-driven insights in real-time.
                        <Sparkles className="w-4 h-4 text-violet-500" />
                    </p>
                </div>
            </div>
            
            <TablesSection />
        </div>
    )
}
