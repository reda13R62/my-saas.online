import { BarChart3, ArrowRight, AlertTriangle, TrendingUp, FileText } from "lucide-react"
import { SectionCard, SectionTitle } from "./section-card"
import { ProgressBar } from "./progress-bar"

const requirements = [
  {
    icon: AlertTriangle,
    label: "Reach $50k in trading volume",
    current: "Current: $32k",
    percent: 64,
  },
  {
    icon: TrendingUp,
    label: "Maintain 65% win rate",
    current: "Current: 62.7%",
    percent: 96,
  },
  {
    icon: FileText,
    label: "Complete 100 trades",
    current: "Current: 87",
    percent: 87,
  },
]

// Account tier progress and next-tier requirements
export function AccountTierCard() {
  return (
    <SectionCard>
      <SectionTitle icon={<BarChart3 className="h-4 w-4" />}>Account Tier</SectionTitle>

      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground">Current Tier</p>
          <p className="text-2xl font-bold text-primary">Pro Trader</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Level <span className="font-bold text-foreground">3</span> of 5
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Benefits unlocked</p>
          <p className="text-lg font-bold text-success">15/20</p>
        </div>
      </div>

      <ProgressBar value={70} className="mt-3 h-2.5" />

      <p className="mt-6 mb-4 text-sm font-semibold text-foreground">Next tier requirements</p>
      <div className="space-y-4">
        {requirements.map((req) => {
          const Icon = req.icon
          return (
            <div key={req.label} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">{req.label}</span>
                  <span className="text-xs text-muted-foreground">{req.current}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ProgressBar value={req.percent} className="h-1.5" />
                  <span className="w-9 text-right text-xs font-semibold text-foreground">{req.percent}%</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98] glow-primary-soft">
        Upgrade to Elite
        <ArrowRight className="h-4 w-4" />
      </button>
    </SectionCard>
  )
}
