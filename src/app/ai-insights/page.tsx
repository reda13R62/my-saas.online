"use client"

import { BrainCircuit } from "lucide-react"
import Sidebar from "@/components/sidebar"
import { aiInsightsData, confidenceLabel } from "@/lib/ai-insights-data"
import { DateRangeControl } from "@/components/ai-intelligence/date-range-control"
import { AnalysisContextBar } from "@/components/ai-intelligence/analysis-context-bar"
import { ScoreCard } from "@/components/ai-intelligence/score-card"
import { ExecutiveSummary } from "@/components/ai-intelligence/executive-summary"
import { KeyInsights } from "@/components/ai-intelligence/key-insights"
import { RecommendationCard } from "@/components/ai-intelligence/recommendation-card"
import { PerformanceComparison } from "@/components/ai-intelligence/performance-comparison"
import { WhyItMatters } from "@/components/ai-intelligence/why-it-matters"
import { DataQualityFooter } from "@/components/ai-intelligence/data-quality-footer"

export default function AIInsightsPage() {
  const data = aiInsightsData
  const label = confidenceLabel(data.confidence)

  const scoreMetrics = [
    { id: "consistency", label: "Consistency", value: data.consistency },
    { id: "risk-discipline", label: "Risk Discipline", value: data.riskDiscipline },
    { id: "execution", label: "Execution", value: data.execution },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="ml-[232px] min-w-0">
        <div className="mx-auto w-full max-w-[1600px] px-4 pb-10 pt-6 sm:px-6 lg:px-8">
          {/* Page header */}
          <header className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange/10 text-orange shadow-[0_0_28px_-6px_rgba(255,122,0,0.55)]">
                  <BrainCircuit className="h-5 w-5" />
                </span>
                <h1 className="min-w-0 break-words text-[22px] font-bold leading-snug tracking-tight text-foreground">
                  AI Trading Intelligence
                </h1>
              </div>
              <p className="mt-2 text-[13px] text-muted-foreground">Understand your trading. Improve your decisions.</p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Analysis Ready
              </span>
              <DateRangeControl />
            </div>
          </header>

          {/* Analysis context bar — period, dataset, comparison, confidence */}
          <AnalysisContextBar
            period={data.analysisPeriod}
            tradeCount={data.tradeCount}
            comparedWith={data.comparedWith}
            confidence={data.confidence}
            confidenceLabel={label}
            className="mb-6"
          />

          {/* Score + Executive summary — balanced 1/3 + 2/3 columns on desktop */}
          <div className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
            <div className="min-w-0 xl:col-span-1">
              <ScoreCard
                score={data.score}
                status={data.status}
                scoreChange={data.scoreChange}
                confidence={data.confidence}
                tradeCount={data.tradeCount}
                metrics={scoreMetrics}
              />
            </div>
            <div className="min-w-0 xl:col-span-2">
              <ExecutiveSummary summary={data.summary} sections={data.assessments} />
            </div>
          </div>

          {/* Key Insights + AI Recommendation — balanced 2-column grid */}
          <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="min-w-0">
              <KeyInsights insights={data.insights} />
            </div>
            <div className="min-w-0">
              <RecommendationCard data={data.recommendation} />
            </div>
          </div>

          {/* Performance comparison + why it matters */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="min-w-0">
              <PerformanceComparison items={data.performance} />
            </div>
            <div className="min-w-0">
              <WhyItMatters text={data.whyItMatters} />
            </div>
          </div>

          {/* Data quality + educational disclaimer */}
          <DataQualityFooter
            tradeCount={data.tradeCount}
            confidence={data.confidence}
            confidenceLabel={label}
            period={data.analysisPeriod}
            minTradesForConfidence={data.minTradesForConfidence}
            disclaimer={data.educationalDisclaimer}
          />
        </div>
      </main>
    </div>
  )
}