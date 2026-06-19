"use client"

import { useState } from "react"
import {
  Activity,
  User,
  CreditCard,
  Plug,
  Bell,
  Shield,
  Scale,
  Database,
  Receipt,
  Users,
  AlertTriangle,
  HelpCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Badge = { label: string; tone: "primary" | "success" }

const navItems: { label: string; icon: typeof User; badge?: Badge; danger?: boolean }[] = [
  { label: "Account Settings", icon: User },
  { label: "Subscription & Billing", icon: CreditCard, badge: { label: "PRO", tone: "primary" } },
  { label: "API & Integrations", icon: Plug, badge: { label: "NEW", tone: "primary" } },
  { label: "Notifications & Alerts", icon: Bell },
  { label: "Privacy & Security", icon: Shield },
  { label: "Trading Rules & Limits", icon: Scale },
  { label: "Data & Export", icon: Database },
  { label: "Billing History", icon: Receipt },
  { label: "Referral Program", icon: Users, badge: { label: "EARN", tone: "success" } },
  { label: "Danger Zone", icon: AlertTriangle, danger: true },
]

export function Sidebar() {
  const [active, setActive] = useState("Account Settings")

  return (
    <aside className="flex w-full flex-col gap-6 border-border bg-sidebar p-5 lg:h-screen lg:w-72 lg:border-r">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-1 pt-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Activity className="h-5 w-5" />
        </div>
        <span className="text-xl font-bold tracking-tight text-foreground">PropPulse</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const isActive = active === item.label
          const Icon = item.icon
          return (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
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
              <span className="flex-1 text-left">{item.label}</span>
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
            </button>
          )
        })}
      </nav>

      {/* Help card */}
      <div className="glass rounded-2xl border border-border p-4">
        <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-foreground">
          <HelpCircle className="h-4 w-4 text-primary" />
          Need Help?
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
