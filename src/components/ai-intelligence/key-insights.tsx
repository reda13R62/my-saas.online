import { Sparkles, AlertTriangle, CheckCircle2, Clock, TrendingUp, type LucideIcon } from "lucide-react"
import { SectionCard } from "./section-card"
import type { AIInsight, AIInsightStatus } from "@/lib/ai-insights-data"
import { cn } from "@/lib/utils"

const STATUS_META: Record<AIInsightStatus, { icon: LucideIcon; label: string; badge: string; iconBox: string }> = {
  danger: {
    icon: AlertTriangle,
    label: "High",
    badge: "bg-red-500/10 text-red-400 border-red-500/25",
    iconBox: "bg-red-500/10 text-red-400",
  },
  positive: {
    icon: CheckCircle2,
    label: "Good",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
    iconBox: "bg-emerald-500/10 text-emerald-400",
  },
  info: {
    icon: Clock,
    label: "Best",
    badge: "bg-sky-500/10 text-sky-400 border-sky-500/25",
    iconBox: "bg-sky-500/10 text-sky-400",
  },
  warning: {
    icon: AlertTriangle,
    label: "Warning",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/25",
    iconBox: "bg-amber-500/10 text-amber-400",
  },
}

export function KeyInsights({ insights }: { insights: AIInsight[] }) {
  return (
    <SectionCard title="Key Insights" subtitle="What matters most right now" icon={Sparkles} className="h-full">
      <ul className="grid grid-cols-1 gap-3 [grid-auto-rows:1fr]">
        {insights.map((insight) => {
          const meta = STATUS_META[insight.status]
          const Icon = meta.icon
          return (
            <li
              key={insight.id}
              className="flex min-w-0 items-center gap-3.5 rounded-2xl border border-border/70 bg-[#0D1117] p-4"
            >
              <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", meta.iconBox)}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <h3 className="min-w-0 break-words text-sm font-bold text-white">{insight.title}</h3>
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                      meta.badge,
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {meta.label}
                  </span>
                </div>
                {insight.value && (
                  <p className="mt-1 break-words text-[15px] font-bold text-sky-400 tabular-nums">{insight.value}</p>
                )}
                <p className={cn("break-words text-xs leading-relaxed text-muted-foreground", insight.value && "mt-1")}>
                  {insight.description}
                </p>
                {insight.evidence && (
                  <div className="mt-2 flex min-w-0">
                    <span className="inline-flex min-w-0 flex-wrap items-center gap-1.5 rounded-md border border-border/80 bg-white/[0.03] px-2 py-1 text-[11px] font-medium leading-snug text-gray-300">
                      <TrendingUp className="h-3 w-3 shrink-0 text-gray-500" />
                      <span className="min-w-0 break-words tabular-nums">{insight.evidence}</span>
                    </span>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}