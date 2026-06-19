import { CandlestickChart, Target, DollarSign, Activity } from "lucide-react"
import { stats } from "@/lib/journal-data"
import { cn } from "@/lib/utils"

const iconMap = {
  candles: CandlestickChart,
  target: Target,
  dollar: DollarSign,
  activity: Activity,
}

export function StatsRow() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = iconMap[stat.icon as keyof typeof iconMap]
        const green = stat.tone === "green"
        return (
          <div
            key={stat.label}
            className="group rounded-2xl border border-border bg-card/70 p-5 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_8px_30px_-10px_oklch(0.7_0.19_41/0.35)]"
          >
            <div className="flex items-center gap-4">
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-full",
                  green
                    ? "bg-positive/15 text-positive"
                    : "bg-primary/15 text-primary",
                )}
              >
                <Icon className="size-5" />
              </span>
              <div>
                <p className="whitespace-nowrap text-sm text-muted-foreground">{stat.label}</p>
                <p
                  className={cn(
                    "mt-1 text-2xl font-bold tracking-tight",
                    green ? "text-positive" : "text-foreground",
                  )}
                >
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
