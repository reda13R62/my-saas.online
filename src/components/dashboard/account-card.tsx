import { Calendar, MoreVertical, Gem } from "lucide-react"
import type { Account } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const statusStyles: Record<Account["status"], string> = {
  safe: "text-[#22c55e] bg-[#22c55e]/10 border-[#22c55e]/30 shadow-[0_0_12px_rgba(34,197,94,0.3)]",
  warning:
    "text-[#f97316] bg-[#f97316]/10 border-[#f97316]/30 shadow-[0_0_12px_rgba(249,115,22,0.3)]",
  danger:
    "text-[#ef4444] bg-[#ef4444]/10 border-[#ef4444]/30 shadow-[0_0_12px_rgba(239,68,68,0.3)]",
}

// Inline colors as fallback in case Tailwind classes aren't resolving

const barInlineColor: Record<Account["status"], string> = {
  safe: "#22c55e", // green
  warning: "#f97316", // orange
  danger: "#ef4444", // red
}

const gemInlineColor: Record<string, string> = {
  FTMO: "#ffffff",
  FundedNext: "#f97316",
}

/**
 * Formats a currency string or number to an abbreviated version (e.g., $10K, $18.4K)
 */
function formatAbbreviatedValue(value: string | number): string {
  // Extract numeric value if it's a string (e.g., "$10,000.00")
  let numericValue: number
  if (typeof value === "string") {
    numericValue = parseFloat(value.replace(/[$,]/g, ""))
  } else {
    numericValue = value
  }

  if (isNaN(numericValue)) return String(value)

  const isNegative = numericValue < 0
  const absValue = Math.abs(numericValue)

  let formatted: string
  if (absValue >= 1000) {
    const kValue = absValue / 1000
    // If it's a whole number or .0, don't show decimal
    formatted = kValue % 1 === 0 ? `${kValue}K` : `${kValue.toFixed(1)}K`
  } else {
    formatted = absValue.toString()
  }

  return `${isNegative ? "-" : ""}$${formatted}`
}

export function AccountCard({ account }: { account: Account }) {
  return (
    <article
      className="flex flex-col rounded-2xl border p-5"
      style={{
        background: "#0B0F19",
        borderColor: "#1f2937",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Gem
            className="h-6 w-6"
            style={{ color: gemInlineColor[account.firm] ?? "#ffffff" }}
            strokeWidth={1.75}
          />
          <span className="text-lg font-bold text-foreground">{account.firm}</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-md border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
              statusStyles[account.status],
            )}
          >
            {account.status}
          </span>
          <button
            className="text-muted-foreground hover:text-foreground"
            aria-label="More options"
          >
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Type + size */}
      <div className="mt-5 flex items-center gap-3">
        <span className="text-base text-muted-foreground">{account.type}</span>
        <span className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-sm font-medium text-foreground">
          {account.size}
        </span>
      </div>

      {/* Profit target */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Profit Target</span>
          <span className="text-base font-bold text-foreground">
            {account.profitTargetLabel}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <div
            className="h-2 flex-1 overflow-hidden rounded-full"
            style={{ background: "#1f2937" }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${account.progressPct}%`,
                background: barInlineColor[account.status],
              }}
            />
          </div>
          <span className="w-10 text-right text-sm font-semibold text-foreground">
            {account.progressPct}%
          </span>
        </div>
      </div>

      {/* Stats grid - Updated with professional layout and abbreviated values */}
      <div className="mt-5 grid grid-cols-[1fr_1.2fr_1fr] gap-2 border-t border-border pt-4 text-center">
        <div className="break-words">
          <p className="text-xs text-muted-foreground">Current Profit</p>
          <p className="mt-1 text-lg font-bold" style={{ color: "#22c55e" }}>
            {formatAbbreviatedValue(account.currentProfit)}
          </p>
        </div>
        <div className="border-x border-border break-words">
          <p className="text-xs text-muted-foreground">Drawdown</p>
          <p className="mt-1 text-lg font-bold" style={{ color: "#f97316" }}>
            {formatAbbreviatedValue(account.drawdown)}
          </p>
          <p className="text-xs text-muted-foreground">{account.drawdownPct}</p>
        </div>
        <div className="break-words">
          <p className="text-xs text-muted-foreground">Remaining Days</p>
          <p className="mt-1 text-lg font-bold text-foreground">{account.remainingDays}</p>
          <p className="text-xs text-muted-foreground">of {account.totalDays}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          Started: {account.startedDate}
        </span>
        <span className="rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground">
          {account.phase}
        </span>
      </div>
    </article>
  )
}
