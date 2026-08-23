import { useSyncExternalStore } from "react"
import { getTrades, type TradeEntry } from "@/lib/trade-store"

// ─────────────────────────────────────────────────────────────────────────────
// Shared, strongly typed date-range selection + filtering.
//
// This is the single source of truth for the active "global" date filter that
// the Topbar writes into and the Dashboard reads from. It lives at module scope
// (a tiny pub/sub around useSyncExternalStore) so it survives client-side
// navigation between the Dashboard, Journal, and Trades pages without needing a
// state-management library.
//
// TODO: Later, when Supabase lands, apply the SAME date-window logic server-side
// so we only pull the trades that fall inside the selected range from the
// database instead of loading/sending everything to the client.
// ─────────────────────────────────────────────────────────────────────────────

export type DateRangePreset =
  | "today"
  | "yesterday"
  | "7d"
  | "30d"
  | "90d"
  | "this-month"
  | "last-month"
  | "this-year"
  | "all-time"
  | "custom"

export interface DateRange {
  start: string // YYYY-MM-DD
  end: string // YYYY-MM-DD
}

export interface DateRangeSelection {
  preset: DateRangePreset
  custom: DateRange
}

export interface DashboardMetrics {
  totalTrades: number
  winningTrades: number
  losingTrades: number
  winRate: number
  netProfit: number
  totalProfit: number
  totalLoss: number
  averageTrade: number
  profitFactor: number
  largestLoss: number
  maxConsecutiveLosses: number
  maxDrawdown: number
  equity: EquityPoint[]
  weekdayCounts: { day: string; value: number }[]
  mostActiveDay: string
}

export interface EquityPoint {
  month: string // x-axis label (e.g. "May 24")
  value: number // running equity balance
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

// Year the mock trade data belongs to (the whole app's mock data is 2024).
// Kept as a single constant so dates stay consistent and deterministic.
const DATA_YEAR = 2024
const BASE_BALANCE = 100000

// ── Date helpers ─────────────────────────────────────────────────────────────

function toISO(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
}

function addDays(d: Date, days: number): Date {
  const out = new Date(d)
  out.setDate(out.getDate() + days)
  return out
}

/** Parse an entryTime string like "May 24, 09:15" into a normalized local Date (midday). */
function parseTradeDate(entryTime: string): Date {
  const datePart = entryTime.split(",")[0].trim() // "May 24"
  const [monthName, dayStr] = datePart.split(/\s+/)
  const month = MONTHS.indexOf(monthName)
  const day = parseInt(dayStr ?? "", 10)
  return new Date(DATA_YEAR, Number.isFinite(month) && month >= 0 ? month : 0, Number.isFinite(day) ? day : 1, 12)
}

/**
 * The date window is anchored to the most recent trade in the dataset, treated
 * as the dataset's "today". This keeps presets meaningful with the existing
 * mock data instead of emptying the dashboard against a future calendar date.
 */
function getReferenceDate(): Date {
  let ref: Date | null = null
  for (const t of getTrades()) {
    const d = parseTradeDate(t.entryTime)
    if (ref === null || d > ref) ref = d
  }
  return ref ?? new Date(DATA_YEAR, 0, 1, 12)
}

/** Compute the [start, end] midnight-boundary window for a preset/custom range. */
function getWindow(sel: DateRangeSelection, now: Date): { start: Date; end: Date } {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12)

  switch (sel.preset) {
    case "today":
      return { start: startOfToday, end: startOfToday }
    case "yesterday": {
      const y = addDays(startOfToday, -1)
      return { start: y, end: y }
    }
    case "7d":
      return { start: addDays(startOfToday, -6), end: startOfToday }
    case "30d":
      return { start: addDays(startOfToday, -29), end: startOfToday }
    case "90d":
      return { start: addDays(startOfToday, -89), end: startOfToday }
    case "this-month":
      return { start: new Date(now.getFullYear(), now.getMonth(), 1, 12), end: startOfToday }
    case "last-month":
      return {
        start: new Date(now.getFullYear(), now.getMonth() - 1, 1, 12),
        end: new Date(now.getFullYear(), now.getMonth(), 0, 12),
      }
    case "this-year":
      return { start: new Date(now.getFullYear(), 0, 1, 12), end: startOfToday }
    case "all-time":
      return { start: new Date(DATA_YEAR, 0, 1, 12), end: startOfToday }
    case "custom": {
      const ref = startOfToday
      const s = sel.custom.start ? parseISO(sel.custom.start) : ref
      const e = sel.custom.end ? parseISO(sel.custom.end) : ref
      return { start: s, end: e }
    }
  }
}

function parseISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(y, (m || 1) - 1, d || 1, 12)
}

/** Return only the trades that fall inside the active selection window. */
export function filterTrades(trades: TradeEntry[], sel: DateRangeSelection): TradeEntry[] {
  const window = getWindow(sel, getReferenceDate())
  return trades.filter((t) => {
    const d = parseTradeDate(t.entryTime)
    return d >= window.start && d <= window.end
  })
}

/** Format a money number as USD (e.g. 3035 -> "$3,035.00"). */
export function formatMoney(value: number): string {
  const sign = value < 0 ? "-$" : "$"
  return `${sign}${Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

function buildEquity(trades: TradeEntry[]): EquityPoint[] {
  const sorted = [...trades].sort(
    (a, b) => parseTradeDate(a.entryTime).getTime() - parseTradeDate(b.entryTime).getTime(),
  )
  let balance = BASE_BALANCE
  const points: EquityPoint[] = []
  for (const t of sorted) {
    balance += t.pnl
    const d = parseTradeDate(t.entryTime)
    points.push({ month: `${MONTHS[d.getMonth()]} ${d.getDate()}`, value: balance })
  }
  return points
}

/** Recalculate every dashboard metric from ONLY the provided (already filtered) trades. */
export function computeMetrics(trades: TradeEntry[]): DashboardMetrics {
  const totalTrades = trades.length
  const winning = trades.filter((t) => t.pnl > 0)
  const losing = trades.filter((t) => t.pnl < 0)
  const netProfit = trades.reduce((sum, t) => sum + t.pnl, 0)
  const totalProfit = winning.reduce((sum, t) => sum + t.pnl, 0)
  const totalLoss = losing.reduce((sum, t) => sum + t.pnl, 0)
  const winRate = totalTrades > 0 ? (winning.length / totalTrades) * 100 : 0
  const averageTrade = totalTrades > 0 ? netProfit / totalTrades : 0
  const absTotalLoss = Math.abs(totalLoss)
  const profitFactor =
    totalTrades > 0
      ? absTotalLoss === 0
        ? totalProfit > 0
          ? Number.POSITIVE_INFINITY
          : 0
        : totalProfit / absTotalLoss
      : 0

  let maxConsecutiveLosses = 0
  let run = 0
  for (const t of trades) {
    if (t.pnl < 0) {
      run += 1
      maxConsecutiveLosses = Math.max(maxConsecutiveLosses, run)
    } else {
      run = 0
    }
  }

  const equity = buildEquity(trades)
  let peak = equity.length > 0 ? equity[0].value : 0
  let maxDrawdown = 0
  for (const p of equity) {
    peak = Math.max(peak, p.value)
    if (peak > 0) maxDrawdown = Math.max(maxDrawdown, ((peak - p.value) / peak) * 100)
  }

  const dayCounts = trades.reduce((acc, t) => {
    const day = DAYS[parseTradeDate(t.entryTime).getDay()]
    acc[day] = (acc[day] ?? 0) + 1
    return acc
  }, {} as Record<string, number>)
  const weekdayCounts = DAYS.map((day) => ({ day, value: dayCounts[day] ?? 0 }))
  const mostActiveDay = weekdayCounts.reduce(
    (best, cur) => (cur.value > best.value ? cur : best),
    weekdayCounts[0],
  ).day

  return {
    totalTrades,
    winningTrades: winning.length,
    losingTrades: losing.length,
    winRate,
    netProfit,
    totalProfit,
    totalLoss,
    averageTrade,
    profitFactor,
    largestLoss: losing.length > 0 ? Math.min(...losing.map((t) => t.pnl)) : 0,
    maxConsecutiveLosses,
    maxDrawdown,
    equity,
    weekdayCounts,
    mostActiveDay,
  }
}

// ── Store (shared across Topbar + Dashboard) ─────────────────────────────────

function defaultCustom(): DateRange {
  const ref = getReferenceDate()
  return { start: toISO(addDays(ref, -29)), end: toISO(ref) }
}

let cachedMenu: DateRangeSelection = { preset: "30d", custom: defaultCustom() }
const listeners = new Set<() => void>()

export function getDateRange(): DateRangeSelection {
  return cachedMenu
}

export function setDateRange(next: DateRangeSelection): void {
  if (next === cachedMenu) return
  cachedMenu = next
  for (const listener of Array.from(listeners)) listener()
}

export function subscribeToDateRange(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useDateRange(): DateRangeSelection {
  // getServerSnapshot keeps the app router's static prerender happy — without
  // it React throws "Missing getServerSnapshot" during SSR for any page that
  // reads the shared date-range store (Dashboard header, AI Insights filter).
  return useSyncExternalStore(subscribeToDateRange, getDateRange, getDateRange)
}

// ── Topbar display label, consistent with the same reference used to filter ──

export function formatRangeDisplay(sel: DateRangeSelection): string {
  if (sel.preset === "today") return "Today"
  if (sel.preset === "yesterday") return "Yesterday"
  if (sel.preset === "all-time") return "All Time"

  const ref = getReferenceDate()
  const window = getWindow(sel, ref)
  const end = `${MONTHS[window.end.getMonth()]} ${window.end.getDate()}, ${window.end.getFullYear()}`
  if (
    window.start.getMonth() === window.end.getMonth() &&
    window.start.getFullYear() === window.end.getFullYear()
  ) {
    return `${MONTHS[window.start.getMonth()]} ${window.start.getDate()} — ${end}`
  }
  return `${MONTHS[window.start.getMonth()]} ${window.start.getDate()}, ${window.start.getFullYear()} — ${end}`
}