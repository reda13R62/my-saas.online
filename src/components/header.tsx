"use client"

import { useRef, useState, useEffect } from "react"
import { Search, Calendar, ChevronDown, AlertCircle, Check, CalendarDays } from "lucide-react"
import { cn } from "@/lib/utils"
import { ProfileMenu } from "@/components/profile-menu"
import { NotificationDropdown } from "@/components/notification-dropdown"
import {
  useDateRange,
  setDateRange,
  formatRangeDisplay,
  type DateRangePreset,
  type DateRange,
} from "@/lib/date-range"

const PRESETS: { id: Exclude<DateRangePreset, "custom">; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "7d", label: "Last 7 Days" },
  { id: "30d", label: "Last 30 Days" },
  { id: "90d", label: "Last 90 Days" },
  { id: "this-month", label: "This Month" },
  { id: "last-month", label: "Last Month" },
  { id: "this-year", label: "This Year" },
  { id: "all-time", label: "All Time" },
]

export function Header() {
  const selection = useDateRange()
  const [open, setOpen] = useState(false)
  const [showCustom, setShowCustom] = useState(false)
  const [customStart, setCustomStart] = useState(selection.custom.start)
  const [customEnd, setCustomEnd] = useState(selection.custom.end)
  const [error, setError] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  const displayText = formatRangeDisplay(selection)

  // Close on outside click
  useEffect(() => {
    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (!ref.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("touchstart", handlePointerDown)
    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("touchstart", handlePointerDown)
    }
  }, [])

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  // TODO: Connect selected date range to Supabase/backend data filtering.
  // (Frontend-only for now — the selected range lives in the shared date-range store.)

  function handleOpenCustom() {
    setCustomStart(selection.custom.start)
    setCustomEnd(selection.custom.end)
    setShowCustom(true)
    setError(null)
  }

  function handleSelectPreset(preset: DateRangePreset) {
    setError(null)
    if (preset === "custom") {
      handleOpenCustom()
      return
    }
    setShowCustom(false)
    setDateRange({ preset, custom: selection.custom })
    setOpen(false)
  }

  function handleApplyCustom() {
    const start = customStart.trim()
    const end = customEnd.trim()
    if (!start || !end) {
      setError("Please select both a start and end date.")
      return
    }
    if (start > end) {
      setError("Start date can't be after the end date.")
      return
    }
    const custom: DateRange = { start, end }
    setDateRange({ preset: "custom", custom })
    setShowCustom(false)
    setError(null)
    setOpen(false)
  }

  return (
    <header className="flex items-center justify-between px-6 py-4">
      {/* Search */}
      <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2 w-[260px]">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search anything..."
          className="flex-1 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground outline-none"
        />
        <div className="flex items-center gap-0.5 rounded border border-border bg-muted/50 px-1.5 py-0.5">
          <span className="text-[10px] text-muted-foreground">&#8984;</span>
          <span className="text-[10px] text-muted-foreground">K</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Date Range */}
        <div className="relative" ref={ref}>
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={open}
            aria-label={`Date range, currently ${displayText}`}
            onClick={() => {
              if (!open) {
                setCustomStart(selection.custom.start)
                setCustomEnd(selection.custom.end)
                setShowCustom(selection.preset === "custom")
                setError(null)
              }
              setOpen((current) => !current)
            }}
            className="flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-[13px] text-foreground hover:bg-accent transition-colors whitespace-nowrap"
          >
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{displayText}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 text-muted-foreground ml-1 transition-transform duration-200",
                open && "rotate-180",
              )}
            />
          </button>

          {/* Dropdown Panel */}
          {open && (
            <div
              role="dialog"
              aria-label="Date range picker"
              className="absolute right-0 top-full z-50 mt-3 w-72 sm:w-80 max-w-[calc(100vw-2rem)] origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#131922] to-[#0b0f16] text-popover-foreground shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,122,0,0.05)] ring-1 ring-black/50 animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200"
            >
              {/* Header */}
              <div className="relative border-b border-white/[0.07] px-4 py-3.5">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-500">
                      Date Range
                    </p>
                    <p className="mt-1 truncate text-[13px] font-semibold text-white">{displayText}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Live
                  </span>
                </div>
              </div>

              {/* Presets */}
              <div className="grid grid-cols-1 gap-1 p-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={cn(
                      "group flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-all duration-150",
                      selection.preset === preset.id
                        ? "bg-gradient-to-r from-orange-500/15 to-transparent font-semibold text-orange-400 ring-1 ring-inset ring-orange-500/25"
                        : "text-gray-300 hover:bg-white/[0.04] hover:text-white",
                    )}
                  >
                    <span>{preset.label}</span>
                    {selection.preset === preset.id && (
                      <Check className="h-3.5 w-3.5 text-orange-400" />
                    )}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleSelectPreset("custom")}
                  className={cn(
                    "group flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-all duration-150",
                    selection.preset === "custom"
                      ? "bg-gradient-to-r from-orange-500/15 to-transparent font-semibold text-orange-400 ring-1 ring-inset ring-orange-500/25"
                      : "text-gray-300 hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-3.5 w-3.5 text-gray-500 group-hover:text-orange-400" />
                    Custom Range
                  </span>
                  {selection.preset === "custom" && <Check className="h-3.5 w-3.5 text-orange-400" />}
                </button>
              </div>

              {/* Custom Range */}
              {showCustom && (
                <div className="border-t border-white/[0.07] bg-black/20 p-4">
                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <label
                        htmlFor="date-range-start"
                        className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-gray-500"
                      >
                        Start Date
                      </label>
                      <div className="relative">
                        <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                        <input
                          id="date-range-start"
                          type="date"
                          value={customStart}
                          onChange={(e) => {
                            setCustomStart(e.target.value)
                            setError(null)
                          }}
                          className="w-full rounded-xl border border-white/10 bg-[#0D1117] py-2.5 pl-9 pr-3 text-sm text-white outline-none transition-all duration-150 placeholder:text-gray-500 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 [color-scheme:dark]"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="date-range-end"
                        className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-gray-500"
                      >
                        End Date
                      </label>
                      <div className="relative">
                        <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                        <input
                          id="date-range-end"
                          type="date"
                          value={customEnd}
                          onChange={(e) => {
                            setCustomEnd(e.target.value)
                            setError(null)
                          }}
                          className="w-full rounded-xl border border-white/10 bg-[#0D1117] py-2.5 pl-9 pr-3 text-sm text-white outline-none transition-all duration-150 placeholder:text-gray-500 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 [color-scheme:dark]"
                        />
                      </div>
                    </div>
                  </div>

                  {error && (
                    <p className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-red-400">
                      <AlertCircle className="h-3 w-3 shrink-0" />
                      {error}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleApplyCustom}
                    className="mt-4 w-full rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 py-2.5 text-sm font-bold text-black shadow-[0_10px_30px_-8px_rgba(255,122,0,0.7)] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
                  >
                    Apply Range
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <NotificationDropdown />

        {/* User */}
        <ProfileMenu />
      </div>
    </header>
  )
}
