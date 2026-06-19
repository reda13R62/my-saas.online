"use client"

import { Search, Calendar, Bell, ChevronDown } from "lucide-react"

export function TopBar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-gray-800 bg-[#0a0a0a] px-6">
      <div className="relative hidden max-w-sm flex-1 md:block">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Search anything..."
          className="h-10 w-full rounded-xl border border-gray-800 bg-[#0D1117] pl-10 pr-16 text-sm text-white outline-none placeholder:text-gray-500 focus:border-orange-500/40"
        />
        <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-gray-700 bg-[#161b22] px-1.5 py-0.5 text-[11px] text-gray-500 lg:block">
          ⌘ K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="flex h-10 items-center gap-2 rounded-xl border border-gray-800 bg-[#0D1117] px-3 text-sm text-white transition-colors hover:border-gray-700">
          <Calendar className="size-4 text-gray-500" />
          <span className="hidden sm:inline">May 24 - Jun 23, 2024</span>
          <ChevronDown className="size-4 text-gray-500" />
        </button>

        <button className="relative flex size-10 items-center justify-center rounded-xl border border-gray-800 bg-[#0D1117] transition-colors hover:border-gray-700">
          <Bell className="size-[18px] text-white" />
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-orange-500 text-[11px] font-semibold text-black">
            3
          </span>
        </button>

        <button className="flex h-10 items-center gap-2.5 rounded-xl border border-gray-800 bg-[#0D1117] px-2 pr-3 transition-colors hover:border-gray-700">
          <div className="flex size-7 items-center justify-center rounded-lg bg-orange-500/20 text-sm font-bold text-orange-500">
            AM
          </div>
          <div className="hidden text-left leading-tight sm:block">
            <div className="flex items-center gap-1 text-sm font-semibold text-white">
              Alex Morgan
              <span className="text-orange-500 text-xs">◆</span>
            </div>
            <div className="text-xs text-gray-500">Elite Trader</div>
          </div>
          <ChevronDown className="size-4 text-gray-500" />
        </button>
      </div>
    </header>
  )
}