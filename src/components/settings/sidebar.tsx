"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Activity,
  ArrowLeft,
  User,
  CreditCard,
  Plug,
  Bell,
  Shield,
  Scale,
  Database,
  AlertTriangle,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Badge = { label: string; tone: "primary" | "success" }

const navItems: { label: string; href: string; icon: typeof User; badge?: Badge; danger?: boolean }[] = [
  { label: "Account Settings", href: "/settings/account", icon: User },
  { label: "Subscription & Billing", href: "/settings/billing", icon: CreditCard, badge: { label: "PRO", tone: "primary" } },
  { label: "API & Integrations", href: "/settings/api", icon: Plug, badge: { label: "NEW", tone: "primary" } },
  { label: "Notifications & Alerts", href: "/settings/notifications", icon: Bell },
  { label: "Privacy & Security", href: "/settings/security", icon: Shield },
  { label: "Trading Rules & Limits", href: "/settings/trading", icon: Scale },
  { label: "Data & Export", href: "/settings/data", icon: Database },
  { label: "Danger Zone", href: "/settings/danger", icon: AlertTriangle, danger: true },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  function handleBack() {
    // If there's not enough history to go back to a page inside the app
    // (e.g. Settings was opened via a bookmark, a new tab, or an external
    // link), fall back to the Dashboard instead of leaving the app.
    if (typeof window !== "undefined" && window.history.length <= 2) {
      router.push("/")
    } else {
      router.back()
    }
  }

  return (
    <aside className="flex w-full flex-col gap-6 border-border bg-sidebar p-5 lg:h-screen lg:w-72 lg:min-w-0 lg:border-r">
      {/* Back */}
      <button
        type="button"
        onClick={handleBack}
        className="flex items-center gap-2 rounded-lg px-1 pt-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" />
        <span>Back</span>
      </button>

      {/* Brand */}
      <div className="flex items-center gap-2.5 px-1 pt-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary sm:h-9 sm:w-9">
          <Activity className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
        <span className="text-lg font-bold tracking-tight text-foreground sm:text-xl truncate">PropPulse</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          // startsWith so nested routes under a section (if any are added later)
          // still highlight the right sidebar entry.
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
          const Icon = item.icon
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary glow-primary"
                  : item.danger
                    ? "text-destructive/80 hover:bg-destructive/10 hover:text-destructive"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground",
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span className="flex-1 text-left truncate">{item.label}</span>
              {item.badge && (
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wide",
                    item.badge.tone === "primary"
                      ? "bg-primary/20 text-primary"
                      : "bg-success/20 text-success",
                  )}
                >
                  {item.badge.label}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Help card */}
      <div className="glass rounded-2xl border border-border p-3 sm:p-4">
        <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-foreground">
          <HelpCircle className="h-4 w-4 text-primary shrink-0" />
          <span className="truncate">Need Help?</span>
        </div>
        <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
          Our support team is here to help you 24/7
        </p>
        <button className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]">
          Contact Support
        </button>
      </div>
    </aside>
  )
}