"use client"

import { useRef, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Bell,
  AlertTriangle,
  ArrowUpRight,
  Sparkles,
  ShieldAlert,
  Info,
  Check,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Notification types used across the app. Keep them strongly typed so this can
// later be swapped for Supabase notifications without changing callers.
export type NotificationType = "risk" | "trade" | "ai" | "prop" | "system"

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  timestamp: string
  read: boolean
  href?: string
}

// Visual styling per notification type (uses existing PropPulse tokens).
const TYPE_STYLES: Record<
  NotificationType,
  { icon: LucideIcon; chip: string; iconColor: string }
> = {
  risk: { icon: AlertTriangle, chip: "bg-warning/10", iconColor: "text-warning" },
  trade: { icon: ArrowUpRight, chip: "bg-success/10", iconColor: "text-success" },
  ai: { icon: Sparkles, chip: "bg-primary/10", iconColor: "text-primary" },
  prop: { icon: ShieldAlert, chip: "bg-warning/10", iconColor: "text-warning" },
  system: { icon: Info, chip: "bg-muted/40", iconColor: "text-muted-foreground" },
}

// TODO: Replace local notifications with Supabase notifications.
// Local mock data — no backend. Fully typed so a backend source can slot in.
const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    type: "risk",
    title: "Risk limit approaching",
    message: "Your daily drawdown is approaching your configured limit.",
    timestamp: "5 min ago",
    read: false,
    href: "/risk",
  },
  {
    id: "2",
    type: "trade",
    title: "Trade closed",
    message: "NAS100 trade closed with +$670.00 profit.",
    timestamp: "12 min ago",
    read: false,
    href: "/trades",
  },
  {
    id: "3",
    type: "ai",
    title: "AI Insight",
    message: "Overtrading detected. You placed 37% more trades than your average.",
    timestamp: "34 min ago",
    read: false,
    href: "/psychology",
  },
  {
    id: "4",
    type: "prop",
    title: "Prop Firm Warning",
    message: "Your account is approaching the daily loss limit.",
    timestamp: "1 hr ago",
    read: false,
    href: "/prop-firms",
  },
  {
    id: "5",
    type: "system",
    title: "New feature available",
    message: "Advanced trading analytics are now available.",
    timestamp: "2 hr ago",
    read: false,
  },
  {
    id: "6",
    type: "risk",
    title: "Volatility spike",
    message: "Elevated volatility detected on major indices.",
    timestamp: "3 hr ago",
    read: true,
    href: "/risk",
  },
  {
    id: "7",
    type: "trade",
    title: "Trade closed",
    message: "EURUSD trade closed with +$240.00 profit.",
    timestamp: "Yesterday",
    read: true,
    href: "/trades",
  },
]
export function NotificationDropdown() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS)
  const ref = useRef<HTMLDivElement>(null)

  const unreadCount = notifications.filter((n) => !n.read).length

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

  function handleOpenItem(item: Notification) {
    if (!item.read) {
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)),
      )
    }
    // Navigate only if a route exists; otherwise just mark as read.
    if (item.href) {
      setOpen(false)
      router.push(item.href)
    }
  }

  function handleMarkAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  return (
    <div className="relative" ref={ref}>
      {/* Trigger */}
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={
          unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"
        }
        onClick={() => setOpen((current) => !current)}
        className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card transition-colors hover:bg-accent"
      >
        <Bell className="h-[18px] w-[18px] text-muted-foreground" />
        {unreadCount > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-orange px-1 text-[10px] font-bold leading-none text-primary-foreground">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          role="menu"
          aria-label="Notifications"
          className="absolute right-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] origin-top-right overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl shadow-black/60 animate-in fade-in-0 zoom-in-95 duration-150"
        >
{/* Header */}
          <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">Notifications</p>
              {unreadCount > 0 && (
                <p className="text-[11px] text-muted-foreground">{unreadCount} unread</p>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="flex items-center gap-1.5 text-[11px] font-medium text-primary transition-colors hover:text-primary/80"
              >
                <Check className="h-3 w-3" />
                Mark all as read
              </button>
            )}
          </div>

          {/* List / Empty state */}
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/60 text-muted-foreground">
                <Check className="h-5 w-5" />
              </span>
              <p className="text-sm font-medium text-foreground">No notifications</p>
              <p className="text-xs text-muted-foreground">You&apos;re all caught up.</p>
            </div>
          ) : (
            <div className="max-h-[26rem] overflow-y-auto p-2">
              {notifications.map((item) => {
                const style = TYPE_STYLES[item.type]
                const Icon = style.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleOpenItem(item)}
                    className={cn(
                      "group flex w-full items-start gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors duration-150 hover:bg-accent",
                      !item.read && "bg-accent/40",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                        style.chip,
                        style.iconColor,
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "truncate text-[13px] leading-tight",
                            item.read
                              ? "font-medium text-muted-foreground"
                              : "font-semibold text-foreground",
                          )}
                        >
                          {item.title}
                        </span>
                        {!item.read && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        )}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                        {item.message}
                      </span>
                      <span className="mt-1 block text-[11px] text-muted-foreground/70">
                        {item.timestamp}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}