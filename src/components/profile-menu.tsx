"use client"

import { useRef, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  ChevronDown,
  Settings,
  Sparkles,
  Bell,
  Moon,
  LogOut,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Toggle } from "@/components/settings/toggle"

const MENU_ITEMS: { label: string; icon: LucideIcon; path: string }[] = [
  { label: "Account Settings", icon: Settings, path: "/settings" },
  { label: "Subscription", icon: Sparkles, path: "/settings/billing" },
  { label: "Notifications", icon: Bell, path: "/settings/notifications" },
]

export function ProfileMenu() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  const ref = useRef<HTMLDivElement>(null)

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

  function handleNavigate(path: string) {
    setOpen(false)
    router.push(path)
  }

  // TODO: Wire up real authentication/logout here once auth lands.
  // Deliberately not implementing real logout or touching Supabase Auth.
  function handleLogout() {
    setOpen(false)
  }

  return (
    <div className="relative" ref={ref}>
      {/* Trigger */}
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "group flex items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors duration-200",
          open ? "bg-accent" : "hover:bg-accent",
        )}
      >
        <div className="relative shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 via-cyan-500 to-blue-500 ring-2 ring-white/10 transition-shadow duration-200 group-hover:ring-white/25">
            <span className="text-xs font-semibold text-white">AM</span>
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-background" />
        </div>
        <div className="text-left">
          <p className="text-[13px] font-medium leading-tight text-foreground">Alex Morgan</p>
          <p className="text-[11px] leading-tight text-muted-foreground">Elite Trader</p>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="menu"
          aria-label="Account menu"
          className="absolute right-0 top-full z-50 mt-3 w-72 origin-top-right overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl shadow-black/60 animate-in fade-in-0 zoom-in-95 duration-150"
        >
          {/* Accent edge */}
          <div className="h-[3px] w-full bg-gradient-to-r from-primary/0 via-primary to-primary/0" />

          {/* Header */}
          <div className="relative border-b border-border/70 bg-gradient-to-br from-[#16212c] via-card to-card p-4">
            <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative flex items-center gap-3">
              <div className="relative shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 via-cyan-500 to-blue-500 ring-2 ring-white/10">
                  <span className="text-sm font-semibold text-white">AM</span>
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-success/60" />
                  <span className="relative h-3 w-3 rounded-full bg-success ring-2 ring-[#10161d]" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold leading-tight text-foreground">
                  Alex Morgan
                </p>
                <p className="truncate text-[11px] leading-tight text-muted-foreground">
                  Elite Trader
                </p>
              </div>
            </div>
            <div className="relative mt-3 inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success/10 px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-success">
                Account Active
              </span>
            </div>
          </div>

          {/* Menu */}
          <div className="p-2">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                onClick={() => handleNavigate(item.path)}
                className="group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-foreground transition-colors duration-150 hover:bg-accent"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/60 text-muted-foreground transition-colors duration-150 group-hover:bg-primary/10 group-hover:text-primary">
                  <item.icon className="h-4 w-4" />
                </span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Appearance */}
          <div className="flex items-center justify-between gap-3 border-t border-border/70 bg-background/40 px-3 py-3">
            <span className="flex items-center gap-2.5 text-[13px] font-medium text-foreground">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/60 text-muted-foreground">
                <Moon className="h-4 w-4" />
              </span>
              Dark Mode
            </span>
            <Toggle checked={darkMode} onChange={setDarkMode} label="Dark Mode" />
          </div>

          {/* Log out */}
          <div className="border-t border-border/70 p-2">
            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-destructive transition-colors duration-150 hover:bg-destructive/10"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive transition-colors duration-150 group-hover:bg-destructive/20">
                <LogOut className="h-4 w-4" />
              </span>
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}