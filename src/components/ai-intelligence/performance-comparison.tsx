import { GitCompareArrows, ArrowUpRight, Minus, type LucideIcon } from "lucide-react"
import { SectionCard } from "./section-card"
import { cn } from "@/lib/utils"
import type { ComparisonItem } from "@/lib/ai-insights-data"

const TONE_META: Record<ComparisonItem["tone"], { icon: LucideIcon | null; chip: string }> = {
  good: {
    icon: ArrowUpRight,
    chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
  },
  bad: {
    icon: ArrowUpRight,
    chip: "border-red-500/25 bg-red-500/10 text-red-400",
  },
  neutral: {
    icon: Minus,
    chip: "border-border bg-white/[0.04] text-gray-300",
  },
}

/**
 * Compact change-vs-previous-period card. Rows carry a small trend chip so the
 * reader can scan "worse / better / unchanged" at a glance, using the existing
 * green / red / neutral palette.
 */
export function PerformanceComparison({ items }: { items: ComparisonItem[] }) {
  return (
    <SectionCard
      title="Performance Comparison"
      subtitle="vs. previous equivalent period"
      icon={GitCompareArrows}
      className="h-full"
    >
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => {
          const meta = TONE_META[item.tone]
          const Icon = meta.icon
          return (
            <li
              key={item.id}
              className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border/70 bg-[#0D1117] px-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">{item.label}</p>
                <p className="mt-0.5 break-words text-xs leading-snug text-muted-foreground">{item.change}</p>
              </div>
              {Icon && (
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold tabular-nums",
                    meta.chip,
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.value}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}