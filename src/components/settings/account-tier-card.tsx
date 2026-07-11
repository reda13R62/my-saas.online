import { BarChart3, ArrowRight, TrendingUp, FileText, Sparkles, Target } from "lucide-react"
import { SettingsCard, CardHeader, CardContent, ProgressStat, StatusBadge, CardDivider } from "./settings-card"

const requirements = [
  { icon: TrendingUp, label: "Trading Volume", target: "$50k", current: "$32k", value: 64, barColor: "bg-chart-1" },
  { icon: Target, label: "Win Rate", target: "65%", current: "62.7%", value: 96, barColor: "bg-chart-2" },
  { icon: FileText, label: "Completed Trades", target: "100", current: "87", value: 87, barColor: "bg-chart-3" },
]

export function AccountTierCard() {
  return (
    <SettingsCard variant="primary">
      <CardHeader icon={<BarChart3 className="h-3.5 w-3.5" />} title="Account Tier" />

      <CardContent>
        {/* Tier badge and level */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Current Tier</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-primary">Pro Trader</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Level</p>
            <p className="mt-1 text-2xl font-bold text-foreground">3/5</p>
          </div>
        </div>

        <ProgressStat value={70} className="mt-5" barColor="bg-gradient-to-r from-primary/70 to-primary" showLabel={false} />
        <div className="mt-1.5 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Apprentice</span>
          <span className="font-semibold text-foreground">Elite</span>
        </div>

        <CardDivider />

        {/* Benefits */}
        <div className="flex items-center justify-between gap-3 rounded-xl bg-success/[0.04] px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Benefits unlocked</p>
              <p className="text-sm font-bold text-success">15 / 20</p>
            </div>
          </div>
          <StatusBadge label="75%" tone="success" />
        </div>

        <CardDivider />

        {/* Requirements */}
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          Next tier requirements
        </p>
        <div className="space-y-5">
          {requirements.map((req) => {
            const Icon = req.icon
            return (
              <div key={req.label} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/60 text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-foreground">{req.label}</span>
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      <span className="font-semibold text-foreground">{req.current}</span>
                      <span className="mx-1">/</span>
                      {req.target}
                    </span>
                  </div>
                  <ProgressStat value={req.value} className="mt-1.5" barColor={req.barColor} showLabel={false} />
                </div>
              </div>
            )
          })}
        </div>

        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/90 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:opacity-90 active:scale-[0.98]">
          Upgrade to Elite
          <ArrowRight className="h-4 w-4" />
        </button>
      </CardContent>
    </SettingsCard>
  )
}