import { Info } from "lucide-react"
import { SectionCard } from "./section-card"

/**
 * Small informational block that connects a detected behavior to its likely
 * performance effect. Uses the blue informational treatment already present
 * in the Key Insights best-window chip.
 */
export function WhyItMatters({ text }: { text: string }) {
  return (
    <SectionCard title="Why This Matters" subtitle="How behavior connects to performance" icon={Info} className="h-full">
      <div className="flex items-start gap-3 rounded-xl border border-sky-500/15 bg-sky-500/[0.04] p-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400">
          <Info className="h-4 w-4" />
        </span>
        <p className="min-w-0 break-words text-[13px] leading-relaxed text-gray-300">{text}</p>
      </div>
    </SectionCard>
  )
}