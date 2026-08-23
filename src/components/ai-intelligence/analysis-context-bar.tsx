import { CalendarRange, BarChart3, ArrowLeftRight, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnalysisContextBarProps {
  period: string
  tradeCount: number
  comparedWith: string
  confidence: number
  confidenceLabel: string
  className?: string
}

/**
 * Compact metadata strip shown right under the AI Insights page header.
 * States the analysis window, the dataset, the comparison and the AI
 * confidence in a single quiet row that doesn't compete with the score card.
 * Uses the same card background + hairline border language as the rest of the
 * PropPulse UI.
 */
export function AnalysisContextBar({
  period,
  tradeCount,
  comparedWith,
  confidence,
  confidenceLabel: label,
  className,
}: AnalysisContextBarProps) {
  const items = [
    { icon: CalendarRange, label: "Analysis period", value: period },
    { icon: BarChart3, label: "Trades analyzed", value: `${tradeCount} trades` },
    { icon: ArrowLeftRight, label: "Compared with", value: comparedWith },
    { icon: ShieldCheck, label: "Confidence", value: `${label} · ${confidence}%` },
  ]

  return (
    <section
      aria-label="Analysis context"
      className={cn(
        "grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border/70 sm:grid-cols-2 xl:grid-cols-4",
        className,
      )}
    >
      {items.map(({ icon: Icon, label: itemLabel, value }) => (
        <div key={itemLabel} className="flex min-w-0 items-center gap-2.5 bg-card px-4 py-3">
          <Icon className="h-4 w-4 shrink-0 text-gray-500" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{itemLabel}</p>
            <p className="mt-0.5 break-words text-xs font-semibold leading-snug text-gray-200">{value}</p>
          </div>
        </div>
      ))}
    </section>
  )
}