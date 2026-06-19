"use client"

import { Plus, Search, SlidersHorizontal, ChevronDown } from "lucide-react"
import { trades, type Trade } from "@/lib/journal-data"
import { cn } from "@/lib/utils"

function DirectionBadge({ direction }: { direction: Trade["direction"] }) {
  const long = direction === "Long"
  return (
    <span
      className={cn(
        "rounded-md px-2 py-0.5 text-xs font-medium ring-1",
        long
          ? "bg-positive/10 text-positive ring-positive/20"
          : "bg-negative/10 text-negative ring-negative/20",
      )}
    >
      {direction}
    </span>
  )
}

export function TradeTable() {
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button className="flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
          <Plus className="size-4" />
          Add Trade
        </button>

        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search trades..."
            className="h-11 w-full rounded-xl border border-border bg-card/60 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/40"
          />
        </div>

        <button className="flex h-11 items-center gap-2 rounded-xl border border-border bg-card/60 px-4 text-sm text-foreground transition-colors hover:border-primary/40">
          <SlidersHorizontal className="size-4 text-muted-foreground" />
          Filters
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-border text-left align-bottom">
                <Th>Symbol</Th>
                <Th sub="Price">Entry</Th>
                <Th sub="Time"> </Th>
                <Th sub="Price">Exit</Th>
                <Th sub="Time"> </Th>
                <Th sub="Stop Loss">SL / TP</Th>
                <Th sub="Take Profit"> </Th>
                <Th sub="Amount">Profit / Loss</Th>
                <Th>Risk %</Th>
                <Th>Mood</Th>
              </tr>
            </thead>
            <tbody>
              {trades.map((t, i) => {
                const profit = t.pnl >= 0
                return (
                  <tr
                    key={`${t.symbol}-${i}`}
                    className="border-b border-border/60 transition-colors last:border-0 hover:bg-secondary/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-base">
                          {t.flag}
                        </span>
                        <span className="font-medium text-foreground">{t.symbol}</span>
                        <DirectionBadge direction={t.direction} />
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-2 py-4 font-medium text-foreground">{t.entryPrice}</td>
                    <td className="whitespace-nowrap px-2 py-4 text-muted-foreground">{t.entryTime}</td>
                    <td className="whitespace-nowrap px-2 py-4 font-medium text-foreground">{t.exitPrice}</td>
                    <td className="whitespace-nowrap px-2 py-4 text-muted-foreground">{t.exitTime}</td>
                    <td className="whitespace-nowrap px-2 py-4 text-negative">{t.stopLoss}</td>
                    <td className="whitespace-nowrap px-2 py-4 text-positive">{t.takeProfit}</td>
                    <td
                      className={cn(
                        "whitespace-nowrap px-2 py-4 font-semibold",
                        profit ? "text-positive" : "text-negative",
                      )}
                    >
                      {t.pnlLabel}
                    </td>
                    <td className="whitespace-nowrap px-2 py-4 text-foreground">{t.risk}</td>
                    <td className="px-5 py-4 text-lg">{t.mood}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <Pagination />
      </div>
    </section>
  )
}

function Th({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <th className="px-2 py-4 first:pl-5 last:pr-5">
      <div className="font-medium text-foreground">{children}</div>
      {sub && <div className="mt-0.5 text-xs font-normal text-muted-foreground">{sub}</div>}
    </th>
  )
}

function Pagination() {
  const pages = [1, 2, 3, 4, 5]
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-5 py-4">
      <div className="hidden flex-1 sm:block" />
      <div className="mx-auto flex items-center gap-1.5">
        <PageBtn>{"‹"}</PageBtn>
        {pages.map((p) => (
          <PageBtn key={p} active={p === 1}>
            {p}
          </PageBtn>
        ))}
        <PageBtn>{"›"}</PageBtn>
      </div>
      <button className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card/60 px-3 text-sm text-foreground transition-colors hover:border-primary/40">
        10 / page
        <ChevronDown className="size-4 text-muted-foreground" />
      </button>
    </div>
  )
}

function PageBtn({
  children,
  active,
}: {
  children: React.ReactNode
  active?: boolean
}) {
  return (
    <button
      className={cn(
        "flex size-9 items-center justify-center rounded-lg text-sm transition-colors",
        active
          ? "bg-primary font-semibold text-primary-foreground ring-1 ring-primary/40"
          : "border border-border bg-card/60 text-foreground hover:border-primary/40",
      )}
    >
      {children}
    </button>
  )
}
