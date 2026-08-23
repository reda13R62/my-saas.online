"use client"

import { useState } from "react"
import { Database, Download, FileText, CalendarRange } from "lucide-react"
import {
  SettingsCard,
  CardHeader,
  CardContent,
  ToggleRow,
  CardDivider,
} from "./settings-card"

const exportTypes = [
  { key: "trades", label: "Trade History", description: "Every executed trade with entry/exit and P&L" },
  { key: "journal", label: "Journal Entries", description: "Your notes, screenshots, and tags per trade" },
  { key: "reports", label: "Performance Reports", description: "Weekly and monthly performance summaries" },
] as const

const recentExports = [
  { name: "trade-history-jul-2026.csv", date: "Aug 1, 2026", size: "218 KB" },
  { name: "performance-report-q2-2026.pdf", date: "Jul 3, 2026", size: "1.4 MB" },
  { name: "journal-export-jun-2026.csv", date: "Jun 30, 2026", size: "96 KB" },
]

export function DataExportCard() {
  const [selected, setSelected] = useState<Record<string, boolean>>({
    trades: true,
    journal: false,
    reports: false,
  })
  const [format, setFormat] = useState<"csv" | "pdf">("csv")
  const [scheduled, setScheduled] = useState(false)

  const toggle = (key: string) =>
    setSelected((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <SettingsCard>
      <CardHeader icon={<Database className="h-4 w-4" />} title="Data & Export" />

      <CardContent className="space-y-6">
        {/* What to export */}
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            What to Export
          </p>
          <div className="space-y-3">
            {exportTypes.map((item) => (
              <label
                key={item.key}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-secondary/20 p-4 transition-colors hover:border-primary/30"
              >
                <input
                  type="checkbox"
                  checked={selected[item.key]}
                  onChange={() => toggle(item.key)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Format + date range */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Format
            </label>
            <div className="flex gap-2">
              {(["csv", "pdf"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-semibold uppercase transition-colors ${
                    format === f
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Date Range
            </label>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-input px-3 py-2.5">
              <CalendarRange className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="truncate text-sm text-foreground">Last 90 days</span>
            </div>
          </div>
        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/90 px-4 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:opacity-90 active:scale-[0.98]">
          <Download className="h-4 w-4" />
          Export Now
        </button>

        <CardDivider />

        {/* Scheduled exports */}
        <div className="rounded-xl bg-secondary/30 p-4">
          <ToggleRow
            label="Scheduled Exports"
            description="Automatically email a CSV export every Monday"
            checked={scheduled}
            onChange={setScheduled}
          />
        </div>

        <CardDivider />

        {/* Recent exports */}
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Recent Exports
          </p>
          <div className="space-y-2">
            {recentExports.map((f) => (
              <div
                key={f.name}
                className="flex items-center gap-3 rounded-lg bg-secondary/20 px-3 py-2.5"
              >
                <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{f.name}</p>
                  <p className="text-xs text-muted-foreground">{f.date} · {f.size}</p>
                </div>
                <button className="shrink-0 text-muted-foreground hover:text-foreground">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </SettingsCard>
  )
}