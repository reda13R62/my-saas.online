import Link from "next/link"
import { Lightbulb, AlertTriangle, TrendingUp, ListChecks, ArrowRight } from "lucide-react"
import { SectionCard } from "./section-card"
import type { AIRecommendation } from "@/lib/ai-insights-data"
import { cn } from "@/lib/utils"

const PRIORITY_TONES: Record<AIRecommendation["priority"], string> = {
  High: "bg-red-500/10 text-red-400 border-red-500/25",
  Medium: "bg-amber-500/10 text-amber-400 border-amber-500/25",
  Low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
}

const ROW_STYLES = {
  problem: {
    icon: AlertTriangle,
    iconBox: "bg-red-500/10 text-red-400",
    label: "Problem",
    labelClass: "text-red-400",
    border: "border-red-500/15 bg-red-500/[0.03]",
  },
  impact: {
    icon: TrendingUp,
    iconBox: "bg-emerald-500/10 text-emerald-400",
    label: "Impact",
    labelClass: "text-emerald-400",
    border: "border-emerald-500/15 bg-emerald-500/[0.03]",
  },
  action: {
    icon: ListChecks,
    iconBox: "bg-orange/10 text-orange",
    label: "Action",
    labelClass: "text-orange",
    border: "border-orange/15 bg-orange/[0.04]",
  },
} as const

export function RecommendationCard({ data }: { data: AIRecommendation }) {
  const priorityTone = PRIORITY_TONES[data.priority]
  const rows = [
    { ...ROW_STYLES.problem, text: data.problem },
    { ...ROW_STYLES.impact, text: data.impact },
    { ...ROW_STYLES.action, text: data.action },
  ]

  return (
    <SectionCard title="AI Recommendation" subtitle="Your next best move" icon={Lightbulb} className="h-full overflow-hidden">
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 break-words text-[15px] font-bold text-white">{data.title}</h3>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
            priorityTone,
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {data.priority} Priority
        </span>
      </div>

      <ul className="mt-4 flex flex-col gap-2.5">
        {rows.map((row) => {
          const Icon = row.icon
          return (
            <li key={row.label} className={cn("flex items-start gap-3 rounded-xl border p-3", row.border)}>
              <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", row.iconBox)}>
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className={cn("text-[10px] font-bold uppercase tracking-widest", row.labelClass)}>{row.label}</p>
                <p className="mt-0.5 break-words text-[13px] leading-relaxed text-gray-300">{row.text}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <Link
        href={data.actionHref}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange px-5 py-3 text-sm font-bold text-primary-foreground shadow-[0_0_24px_-8px_rgba(255,122,0,0.8)] transition-colors hover:bg-orange/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/40"
      >
        {data.actionLabel}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </SectionCard>
  )
}