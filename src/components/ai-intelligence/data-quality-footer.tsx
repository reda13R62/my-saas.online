import { ShieldCheck, Database, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

interface DataQualityFooterProps {
  tradeCount: number
  confidence: number
  confidenceLabel: string
  period: string
  minTradesForConfidence: number
  disclaimer: string
}

/**
 * Quiet footer row for the AI Insights page. States what the analysis was
 * based on (count, window, confidence) and flips to a low-data warning when
 * there are not enough trades for the conclusions to be considered reliable.
 * The educational disclaimer lives just below it.
 */
export function DataQualityFooter({
  tradeCount,
  confidence,
  confidenceLabel: label,
  period,
  minTradesForConfidence,
  disclaimer,
}: DataQualityFooterProps) {
  const enoughData = tradeCount >= minTradesForConfidence

  return (
    <footer className="mt-6">
      <div
        className={cn(
          "rounded-xl border px-4 py-3",
          enoughData ? "border-border/70 bg-card/60" : "border-amber-500/25 bg-amber-500/[0.04]",
        )}
      >
        {enoughData ? (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="flex min-w-0 items-center gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
              <Database className="h-3.5 w-3.5 shrink-0 text-gray-500" />
              <span className="min-w-0 break-words">
                AI analysis based on{" "}
                <span className="font-semibold text-gray-300 tabular-nums">{tradeCount} trades</span> · {period}
              </span>
            </p>
            <p className="flex min-w-0 items-center gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500/80" />
              <span className="min-w-0">
                Confidence: <span className="font-semibold text-emerald-400">{label} · {confidence}%</span>
              </span>
            </p>
          </div>
        ) : (
          <p className="flex items-start gap-2 text-[11px] leading-relaxed text-amber-400">
            <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" />
            More trading history is needed before this insight can be considered reliable.
          </p>
        )}
      </div>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-gray-600">{disclaimer}</p>
    </footer>
  )
}