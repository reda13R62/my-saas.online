"use client"

import {
  LayoutGrid,
  ArrowLeftRight,
  NotebookText,
  BarChart3,
  ShieldAlert,
  Landmark,
  BrainCircuit,
  Settings,
  Crown,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

const nav = [
  { label: "Dashboard", icon: LayoutGrid },
  { label: "Trades", icon: ArrowLeftRight },
  { label: "Journal", icon: NotebookText, active: true },
  { label: "Analytics", icon: BarChart3 },
  { label: "Risk", icon: ShieldAlert },
  { label: "Prop Firms", icon: Landmark },
  { label: "Psychology", icon: BrainCircuit },
  { label: "Settings", icon: Settings },
]

export function Sidebar() {
  return (
    <aside className="flex w-[260px] shrink-0 flex-col border-r border-border bg-sidebar/80 px-5 py-6 backdrop-blur-xl">
      <div className="flex items-center gap-2.5 px-2">
        <span className="text-primary">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12h3l2-7 4 16 3-11 2 5h6" />
          </svg>
        </span>
        <span className="text-xl font-bold tracking-tight">
          <span className="text-foreground">Prop</span>
          <span className="text-primary">Pulse</span>
        </span>
      </div>

      <nav className="mt-10 flex flex-col gap-1">
        {nav.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                item.active
                  ? "bg-gradient-to-r from-primary/25 to-primary/5 text-foreground shadow-[0_0_24px_-6px_oklch(0.7_0.19_41/0.6)] ring-1 ring-primary/30"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              )}
            >
              <Icon className={cn("size-[18px]", item.active && "text-primary")} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
          <Crown className="size-4" />
          Go Premium
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Unlock advanced analytics and insights.
        </p>
        <button className="mt-3 flex size-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-colors hover:bg-primary/20">
          <ChevronRight className="size-4" />
        </button>
      </div>
    </aside>
  )
}
