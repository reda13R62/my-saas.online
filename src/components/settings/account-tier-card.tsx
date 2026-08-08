import {
  BarChart3,
  ArrowRight,
  TrendingUp,
  FileText,
  Sparkles,
  Target,
} from "lucide-react"

import {
  SettingsCard,
  CardHeader,
  CardContent,
  ProgressStat,
  StatusBadge,
  CardDivider,
} from "./settings-card"

const requirements = [
  {
    icon: TrendingUp,
    label: "Trading Volume",
    target: "$50k",
    current: "$32k",
    value: 64,
    barColor: "bg-chart-1",
  },
  {
    icon: Target,
    label: "Win Rate",
    target: "65%",
    current: "62.7%",
    value: 96,
    barColor: "bg-chart-2",
  },
  {
    icon: FileText,
    label: "Completed Trades",
    target: "100",
    current: "87",
    value: 87,
    barColor: "bg-chart-3",
  },
]

export function AccountTierCard() {
  return (
    <SettingsCard
      variant="primary"
      className="h-full"
    >
      <CardHeader
        icon={<BarChart3 className="h-3.5 w-3.5" />}
        title="Account Tier"
      />

      <CardContent className="space-y-6">
        {/* Tier */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Current Tier
            </p>

            <h2 className="mt-1 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              Pro Trader
            </h2>
          </div>

          <div className="sm:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Level
            </p>

            <p className="mt-1 text-xl font-bold text-foreground sm:text-2xl">
              3/5
            </p>
          </div>
        </div>

        {/* Tier Progress */}
        <div>
          <ProgressStat
            value={70}
            showLabel={false}
            barColor="bg-gradient-to-r from-primary/70 to-primary"
          />

          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              Apprentice
            </span>

            <span className="font-semibold text-foreground">
              Elite
            </span>
          </div>
        </div>

        <CardDivider />

        {/* Benefits */}
        <div className="flex flex-col gap-3 rounded-xl bg-success/[0.05] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
              <Sparkles className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">
                Benefits unlocked
              </p>

              <p className="text-base font-bold text-success">
                15 / 20
              </p>
            </div>
          </div>

          <StatusBadge
            label="75%"
            tone="success"
          />
        </div>

        <CardDivider />

        {/* Requirements */}
        <div>
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Next Tier Requirements
          </p>

          <div className="space-y-5">
            {requirements.map((req) => {
              const Icon = req.icon

              return (
                <div
                  key={req.label}
                  className="flex items-start gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-sm font-semibold text-foreground">
                        {req.label}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          {req.current}
                        </span>{" "}
                        / {req.target}
                      </span>
                    </div>

                    <ProgressStat
                      value={req.value}
                      className="mt-2"
                      barColor={req.barColor}
                      showLabel={false}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Button */}
        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary/90 px-4 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:opacity-90 active:scale-[0.98]">
          Upgrade to Elite
          <ArrowRight className="h-4 w-4" />
        </button>
      </CardContent>
    </SettingsCard>
  )
}