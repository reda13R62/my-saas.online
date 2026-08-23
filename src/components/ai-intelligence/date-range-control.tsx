"use client"

import { CalendarRange } from "lucide-react"
import { cn } from "@/lib/utils"
import { useDateRange, setDateRange, formatRangeDisplay, type DateRangePreset } from "@/lib/date-range"

const OPTIONS: { label: string; preset: DateRangePreset }[] = [
  { label: "1D", preset: "today" },
  { label: "7D", preset: "7d" },
  { label: "30D", preset: "30d" },
  { label: "3M", preset: "90d" },
  { label: "1Y", preset: "this-year" },
  { label: "ALL", preset: "all-time" },
]

/**
 * Compact date-range selector for the AI Insights page. Reuses the same shared
 * date-range store as the main Topbar dropdown, so the selection stays in sync
 * across the whole app.
 */
export function DateRangeControl() {
  const selection = useDateRange()
  const activeLabel = OPTIONS.find((o) => o.preset === selection.preset)?.label

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div
        role="group"
        aria-label="Time range"
        className="flex items-center gap-1 rounded-xl border border-border bg-card/70 p-1"
      >
        {OPTIONS.map((opt) => {
          const isActive = activeLabel === opt.label
          return (
            <button
              key={opt.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => setDateRange({ preset: opt.preset, custom: selection.custom })}
              className={cn(
                "rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/40",
                isActive
                  ? "bg-orange text-primary-foreground shadow-[0_0_14px_-4px_rgba(255,122,0,0.8)]"
                  : "text-gray-400 hover:bg-white/5 hover:text-white",
              )}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
      <span className="flex items-center gap-1.5 rounded-lg border border-border bg-card/70 px-2.5 py-1.5 text-[11px] text-muted-foreground">
        <CalendarRange className="h-3.5 w-3.5 shrink-0" />
        <span className="whitespace-nowrap tabular-nums">{formatRangeDisplay(selection)}</span>
      </span>
    </div>
  )
}
// TODO: Connect AI Insights date range to Supabase trade data.