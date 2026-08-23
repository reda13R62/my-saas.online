import {
  Crown,
  Gift,
  Sparkles,
  ArrowRight,
  CreditCard,
  Receipt,
  ChevronRight,
  Infinity,
  Plus,
  Activity,
  LifeBuoy,
  Ruler,
  Code2,
  Webhook,
  Download,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { SettingsCard, CardHeader, CardContent, StatusBadge } from "./settings-card"

const features: { label: string; description: string; icon: LucideIcon }[] = [
  { label: "Unlimited Trades", description: "No caps on your executions", icon: Infinity },
  { label: "AI-Powered Insights", description: "Smart analysis on every trade", icon: Sparkles },
  { label: "Advanced Analytics", description: "Deep performance metrics", icon: Activity },
  { label: "Priority Support (24/7)", description: "Around-the-clock assistance", icon: LifeBuoy },
  { label: "Custom Indicators", description: "Build your own trading tools", icon: Ruler },
  { label: "API Access", description: "Connect your trading stack", icon: Code2 },
  { label: "Webhook Integration", description: "Automate your workflows", icon: Webhook },
  { label: "Data Export", description: "Take your data anywhere", icon: Download },
]

const billing = [
  { date: "June 15, 2024", id: "INV-2024-006", amount: "$29.00" },
  { date: "May 15, 2024", id: "INV-2024-005", amount: "$29.00" },
  { date: "April 15, 2024", id: "INV-2024-004", amount: "$29.00" },
]

export function SubscriptionBillingCard() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
      {/* Current plan */}
      <SettingsCard variant="primary">
        <CardHeader
          icon={<Sparkles className="h-4 w-4" />}
          title="Current Plan"
          action={<StatusBadge label="Pro Trader" tone="primary" />}
        />

        <CardContent>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                <Crown className="h-8 w-8 text-chart-4 drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]" />
              </div>
              <div>
                <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:mt-0">
                  $29<span className="text-base font-medium text-muted-foreground">/month</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Monthly &middot; <span className="font-medium text-success">Save 20% with Annual</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:w-[280px] sm:shrink-0">
              <div className="rounded-xl bg-secondary/40 p-3 text-center">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Renewal</p>
                <p className="mt-0.5 text-sm font-semibold text-success">June 15</p>
              </div>
              <div className="rounded-xl bg-secondary/40 p-3 text-center">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Remaining</p>
                <p className="mt-0.5 text-sm font-semibold text-success">38 days</p>
              </div>
            </div>
          </div>
        </CardContent>
      </SettingsCard>

      {/* Features / Payment / Billing history */}
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
        <SettingsCard className="flex h-[420px] flex-col">
          <CardHeader
            icon={<Gift className="h-4 w-4" />}
            title="Plan Features"
            action={<StatusBadge label="All included" tone="success" />}
          />
          <CardContent className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto pr-1">
              {features.map(({ label, description, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-secondary/20 px-4 py-3 transition-colors hover:border-primary/20 hover:bg-secondary/40"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">{label}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </SettingsCard>

        <SettingsCard className="flex h-[420px] flex-col">
          <CardHeader
            icon={<CreditCard className="h-4 w-4" />}
            title="Payment Method"
            action={
              <button className="rounded-lg border border-border bg-secondary/20 px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/30 hover:text-primary">
                Update
              </button>
            }
          />
          <CardContent className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
              <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-secondary/70 to-secondary/10">
              {/* Card preview */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg bg-[#1434CB] text-sm font-bold italic tracking-tight text-white shadow-lg shadow-blue-900/30">
                    VISA
                  </div>
                  <div>
                    <p className="text-lg font-bold tracking-wide text-foreground">•••• 4242</p>
                    <p className="text-sm text-muted-foreground">Primary card</p>
                  </div>
                </div>
                <StatusBadge label="Active" tone="success" dot />
              </div>

              {/* Cardholder / Expiry */}
              <div className="grid grid-cols-2 gap-3 border-t border-border/60 bg-background/40 px-4 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Cardholder</p>
                  <p className="mt-1 text-base font-semibold text-foreground">Alex Morgan</p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Expires</p>
                  <p className="mt-1 text-base font-semibold text-foreground">12/26</p>
                </div>
              </div>
            </div>

            {/* Billing email */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/20 px-4 py-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Billing Email</p>
                <p className="mt-0.5 text-sm font-medium text-foreground">alex.morgan@gmail.com</p>
              </div>
              <button className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/30 hover:text-primary">
                Edit
              </button>
            </div>

            {/* Add payment method */}
            <button className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary">
              <Plus className="h-4 w-4" /> Add payment method
            </button>
            </div>
          </CardContent>
        </SettingsCard>

        <SettingsCard className="flex h-[420px] flex-col">
          <CardHeader
            icon={<Receipt className="h-4 w-4" />}
            title="Billing History"
            action={
              <button className="flex items-center gap-0.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80">
                View all <ChevronRight className="h-4 w-4" />
              </button>
            }
          />
          <CardContent className="flex min-h-0 flex-1 flex-col">
            <div className="flex min-h-0 flex-1 flex-col space-y-2 overflow-y-auto pr-1">
              {billing.map((b) => (
                <div
                  key={b.date}
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-border bg-secondary/20 px-4 py-3 transition-colors hover:border-primary/20 hover:bg-secondary/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-success" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">{b.date}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">Pro Trader - {b.id}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-sm font-semibold tabular-nums text-foreground">{b.amount}</span>
                    <StatusBadge label="Paid" tone="success" />
                  </div>
                </div>
              ))}

              {/* Summary + export */}
              <div className="mt-auto space-y-2 pt-3">
                <div className="flex items-center justify-between rounded-xl border border-border bg-secondary/20 px-4 py-3">
                  <span className="text-sm text-muted-foreground">Total paid this cycle</span>
                  <span className="text-sm font-bold tabular-nums text-foreground">$87.00</span>
                </div>
                <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-secondary/20 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/30 hover:text-primary">
                  <Download className="h-4 w-4" /> Export invoices
                </button>
              </div>
            </div>
          </CardContent>
        </SettingsCard>
      </div>

      {/* Upgrade */}
      <SettingsCard variant="primary">
        <CardContent>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-base font-bold text-foreground">Elite Plan</p>
              <p className="text-sm text-primary">$79/month</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Everything in Pro + Advanced AI, Priority API, Custom Alerts
              </p>
            </div>
            <button
              aria-label="Upgrade"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all hover:opacity-90 active:scale-95"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <button className="text-sm text-muted-foreground hover:text-foreground">Downgrade</button>
            <button className="rounded-lg border border-destructive/30 px-3 py-1.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/5">
              Cancel
            </button>
          </div>
        </CardContent>
      </SettingsCard>
    </div>
  )
}