import { Sparkles, CheckCircle2, AlertTriangle, Target, type LucideIcon } from "lucide-react"
import { SectionCard } from "./section-card"
import type { AssessmentSection } from "@/lib/ai-insights-data"
import { cn } from "@/lib/utils"

interface ExecutiveSummaryProps {
  summary: string
  sections: AssessmentSection[]
}

const SECTION_META: Record<
  AssessmentSection["key"],
  { icon: LucideIcon; iconBox: string; labelClass: string; border: string }
> = {
  strength: {
    icon: CheckCircle2,
    iconBox: "bg-emerald-500/10 text-emerald-400",
    labelClass: "text-emerald-400",
    border: "border-emerald-500/15 bg-emerald-500/[0.04]",
  },
  "watch-out": {
    icon: AlertTriangle,
    iconBox: "bg-amber-500/10 text-amber-400",
    labelClass: "text-amber-400",
    border: "border-amber-500/15 bg-amber-500/[0.04]",
  },
  "primary-focus": {
    icon: Target,
    iconBox: "bg-orange/10 text-orange",
    labelClass: "text-orange",
    border: "border-orange/20 bg-orange/[0.06]",
  },
}

export function ExecutiveSummary({ summary, sections }: ExecutiveSummaryProps) {
  return (
    <SectionCard title="AI Executive Summary" subtitle="Overall assessment" icon={Sparkles} className="h-full">
      <p className="break-words text-[15px] font-medium leading-relaxed text-gray-200">{summary}</p>

      <ul className="mt-5 flex flex-col gap-3">
        {sections.map((section) => {
          const meta = SECTION_META[section.key]
          const Icon = meta.icon
          return (
            <li key={section.key} className={cn("flex items-start gap-3 rounded-xl border p-3.5", meta.border)}>
              <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", meta.iconBox)}>
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className={cn("text-[10px] font-bold uppercase tracking-widest", meta.labelClass)}>{section.label}</p>
                <p className="mt-0.5 break-words text-[13px] leading-relaxed text-gray-300">{section.text}</p>
                <p className="mt-1.5 break-words text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-gray-400">Why it matters: </span>
                  {section.significance}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}