import { Sidebar } from "@/components/sidebar"
import { TopBar } from "@/components/journal/top-bar"
import { StatsRow } from "@/components/journal/stats-row"
import { TradeTable } from "@/components/journal/trade-table"
import { AIInsights } from "@/components/journal/ai-insights"

export default function Page() {
  return (
    <div className="flex min-h-screen bg-[#000000] text-foreground">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col ml-[232px] w-[calc(100%-232px)] overflow-visible">
        <TopBar />
        <main className="flex-1 px-6 py-6">
          <header className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight text-white">Trade Journal</h1>
            <p className="mt-1 text-gray-400">Track. Analyze. Improve.</p>
          </header>
          <div className="mb-5">
            <StatsRow />
          </div>
          <div className="mb-5">
            <TradeTable />
          </div>
          <AIInsights />
        </main>
      </div>
    </div>
  )
}