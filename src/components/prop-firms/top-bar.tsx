"use client"

import { Search, Calendar, Bell, ChevronDown } from "lucide-react"

export function TopBar() {
  return (
    <header className="flex h-20 shrink-0 items-center gap-4 border-b border-border px-6 lg:px-8">
      <div className="relative hidden max-w-md flex-1 md:block">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search anything..."
          className="h-11 w-full rounded-xl border border-border bg-card/60 pl-10 pr-16 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/40"
        />
        <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-border bg-secondary px-1.5 py-0.5 text-[11px] text-muted-foreground lg:block">
          ⌘ K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="flex h-11 items-center gap-2.5 rounded-xl border border-border bg-card/60 px-3.5 text-sm text-foreground transition-colors hover:border-primary/40">
          <Calendar className="size-4 text-muted-foreground" />
          <span className="hidden sm:inline">May 24 - Jun 23, 2024</span>
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>

        <button className="relative flex size-11 items-center justify-center rounded-xl border border-border bg-card/60 transition-colors hover:border-primary/40">
          <Bell className="size-[18px] text-foreground" />
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
            3
          </span>
        </button>

        <button className="flex h-11 items-center gap-3 rounded-xl border border-border bg-card/60 px-2 pr-3 transition-colors hover:border-primary/40">
          <img
            src="/trader-avatar.png"
            alt="Alex Morgan"
            className="size-8 rounded-lg object-cover"
          />
          <div className="hidden text-left leading-tight sm:block">
            <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
              Alex Morgan
              <span className="text-primary">◆</span>
            </div>
            <div className="text-xs text-muted-foreground">Elite Trader</div>
          </div>
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  )
}
