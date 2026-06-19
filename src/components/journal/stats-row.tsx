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
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = iconMap[stat.icon as keyof typeof iconMap]
        const green = stat.tone === "green"
        return (
          <div
            key={stat.label}
            className="bg-[#0D1117] border border-gray-800 rounded-2xl p-5 flex items-center justify-between transition-all hover:border-gray-700"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">
                {stat.label}
              </p>
              <p className={cn(
                "text-2xl font-bold leading-none",
                green ? "text-emerald-500" : "text-white"
              )}>
                {stat.value}
              </p>
            </div>
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border border-orange-500/30 bg-orange-500/5 shadow-[0_0_20px_rgba(249,115,22,0.15)]">
              <Icon className={cn("size-5", green ? "text-emerald-500" : "text-orange-500")} />
            </div>
          </div>
        )
      })}
    </div>
  )
}