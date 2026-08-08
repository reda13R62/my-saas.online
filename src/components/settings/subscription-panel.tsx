import { Crown, Check, Sparkles, ArrowRight } from "lucide-react"
import { SettingsCard, CardHeader, CardContent, StatusBadge } from "./settings-card"

const features = [
  "Unlimited Trades",
  "AI-Powered Insights",
  "Advanced Analytics",
  "Priority Support (24/7)",
  "Custom Indicators",
  "API Access",
  "Webhook Integration",
  "Data Export",
]

const billing = [
  { date: "June 15, 2024", amount: "$29.00" },
  { date: "May 15, 2024", amount: "$29.00" },
  { date: "April 15, 2024", amount: "$29.00" },
]

export function SubscriptionPanel() {
  return (
    <div className="flex w-full flex-col gap-6 2xl:w-[28rem] 2xl:shrink-0 2xl:max-h-[calc(100vh-2rem)] 2xl:overflow-y-auto 2xl:sticky 2xl:top-4 min-w-0">
      {/* Subscription overview */}
      <SettingsCard variant="primary">
        <CardHeader icon={<Sparkles className="h-3.5 w-3.5" />} title="Subscription" action={<StatusBadge label="Pro Trader" tone="primary" />} />

        <CardContent>
          <div className="flex flex-col items-center py-2 text-center">
            <Crown className="h-10 w-10 text-chart-4 drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]" />
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              $29<span className="text-base font-medium text-muted-foreground">/month</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Monthly &middot; <span className="text-success font-medium">Save 20% with Annual</span>
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-secondary/40 p-3 text-center">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Renewal</p>
              <p className="mt-0.5 text-sm font-semibold text-success">June 15</p>
            </div>
            <div className="rounded-xl bg-secondary/40 p-3 text-center">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Remaining</p>
              <p className="mt-0.5 text-sm font-semibold text-success">38 days</p>
            </div>
          </div>
        </CardContent>
      </SettingsCard>

      {/* Features */}
      <SettingsCard>
        <CardHeader title="Plan Features" />
        <CardContent>
          <div className="grid grid-cols-1 gap-y-3 gap-x-2 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-foreground">
                <Check className="h-4 w-4 shrink-0 text-success" />
                {f}
              </div>
            ))}
          </div>
        </CardContent>
      </SettingsCard>

      {/* Payment + Billing */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 2xl:grid-cols-2">
        <SettingsCard>
          <CardHeader title="Payment Method" />
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-12 items-center justify-center rounded-md bg-[#1434CB] text-xs font-bold italic text-white">
                VISA
              </div>
              <span className="text-sm font-medium text-foreground">•••• 4242</span>
            </div>
            <div className="mt-3 flex justify-between text-xs">
              <div>
                <p className="text-muted-foreground">Cardholder</p>
                <p className="font-medium text-foreground">Alex Morgan</p>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">Expiry</p>
                <p className="font-medium text-foreground">12/26</p>
              </div>
            </div>
            <button className="mt-3 text-sm font-medium text-primary hover:underline">Update</button>
          </CardContent>
        </SettingsCard>

        <SettingsCard>
          <CardHeader title="Billing History" />
          <CardContent>
            <div className="space-y-2.5">
              {billing.map((b) => (
                <div key={b.date} className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{b.date}</span>
                  <span className="font-semibold text-foreground">{b.amount}</span>
                  <StatusBadge label="Paid" tone="success" />
                </div>
              ))}
            </div>
            <button className="mt-3 text-sm font-medium text-primary hover:underline">View all</button>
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