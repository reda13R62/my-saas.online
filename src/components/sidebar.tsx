"use client"

import {
  LayoutDashboard,
  TrendingUp,
  BookOpen,
  BarChart3,
  Shield,
  Building2,
  Brain,
  Settings,
  Crown,
  ChevronRight,
  Star,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: BookOpen, label: "Journal", href: "/journal" },
  { icon: TrendingUp, label: "Trades", href: "/trades" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Shield, label: "Risk", href: "/risk" },
  { icon: Building2, label: "Prop Firms", href: "/prop-firms" },
  { icon: Brain, label: "Psychology", href: "/psychology" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[232px] flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 pt-5 pb-6">
        <div className="flex h-9 w-9 items-center justify-center">
          <svg viewBox="0 0 40 40" className="h-9 w-9">
            <path
              d="M20 4C20 4 8 16 8 24C8 30.627 13.373 36 20 36C26.627 36 32 30.627 32 24C32 16 20 4 20 4Z"
              fill="#f97316"
            />
            <path
              d="M20 12C20 12 14 20 14 24C14 27.314 16.686 30 20 30C23.314 30 26 27.314 26 24C26 20 20 12 20 12Z"
              fill="#fb923c"
            />
          </svg>
        </div>
        <div className="flex flex-col -space-y-0.5">
          <span className="text-[17px] font-bold text-foreground leading-tight">PropPulse</span>
          <span className="text-[10px] font-bold tracking-[0.15em] text-orange">TRADING</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = item.href === pathname
            const Icon = item.icon

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors",
                    isActive
                      ? "bg-orange text-primary-foreground shadow-[0_0_24px_-6px_oklch(0.7_0.19_41/0.6)]"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Premium Card */}
      <div className="mx-3 mb-3 rounded-xl bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] border border-border/50 p-4">
        <div className="flex items-start justify-between mb-1.5">
          <span className="text-[13px] font-semibold text-foreground">Unlock Premium</span>
          <Crown className="h-5 w-5 text-orange" />
        </div>
        <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
          Get advanced analytics, AI coaching & more.
        </p>
        <button className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-orange px-4 py-2 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-orange/90">
          Upgrade Now
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* User card */}
      <div className="border-t border-sidebar-border px-3 py-3">
        <div
          style={{
            margin: '0 0 8px',
            padding: '10px',
            borderRadius: 12,
            background: 'rgba(255,122,0,0.06)',
            border: '1px solid rgba(255,122,0,0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                overflow: 'hidden',
                flexShrink: 0,
                border: '2px solid rgba(255,122,0,0.3)',
              }}
            >
              <img
                src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1"
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ color: '#fff', fontSize: 12, fontWeight: 700, lineHeight: 1.3 }}>Alex Trader</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ color: '#FF7A00', fontSize: 11, fontWeight: 600 }}>Pro Trader</span>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 8 }}>
            <div style={{ color: '#6B7280', fontSize: 10, marginBottom: 2 }}>Account Balance</div>
            <div style={{ color: '#fff', fontSize: 14, fontWeight: 800 }}>$102,450.75</div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div>
              <div style={{ color: '#6B7280', fontSize: 10 }}>Daily P/L</div>
              <div style={{ color: '#10B981', fontSize: 12, fontWeight: 700 }}>+$1,245.60</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#6B7280', fontSize: 10 }}>Loss Limit</div>
              <div style={{ color: '#EF4444', fontSize: 12, fontWeight: 700 }}>-$2,500.00</div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
              <span style={{ color: '#6B7280', fontSize: 10 }}>Utilization</span>
              <span style={{ color: '#F59E0B', fontSize: 10, fontWeight: 700 }}>49.8%</span>
            </div>
            <div style={{ height: 4, borderRadius: 2, background: '#1F2937' }}>
              <div
                style={{
                  height: '100%',
                  width: '49.8%',
                  borderRadius: 2,
                  background: 'linear-gradient(90deg,#FF7A00,#F59E0B)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Plan badge */}
        <div
          style={{
            margin: '0 0 10px',
            padding: '8px 10px',
            borderRadius: 10,
            background: 'rgba(255,122,0,0.08)',
            border: '1px solid rgba(255,122,0,0.18)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Zap size={11} style={{ color: '#FF7A00' }} />
            <span style={{ color: '#FF7A00', fontSize: 11, fontWeight: 700 }}>Pro Trader Plan</span>
          </div>
          <div style={{ color: '#6B7280', fontSize: 10, marginTop: 2 }}>Renews in 24 days</div>
        </div>
      </div>

    </aside>
  )
}
