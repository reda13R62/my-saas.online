import { Sparkles, Info, TriangleAlert, ShieldCheck, Clock, ChevronRight } from "lucide-react"
import { insights } from "@/lib/journal-data"
import { cn } from "@/lib/utils"

const iconMap = {
  warning: TriangleAlert,
  shield: ShieldCheck,
  clock: Clock,
}

const toneStyles = {
  orange: {
    card: "border-primary/25 from-primary/10",
    icon: "text-primary",
    link: "text-primary",
  },
  green: {
    card: "border-positive/25 from-positive/10",
    icon: "text-positive",
    link: "text-positive",
  },
  blue: {
    card: "border-chart-3/30 from-chart-3/10",
    icon: "text-chart-3",
    link: "text-chart-3",
  },
}

export function AiInsights() {
  return (
    <aside className="hidden w-[320px] shrink-0 flex-col gap-4 border-l border-border p-6 xl:flex">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
          <Sparkles className="size-[18px] text-primary" />
          AI Insights
        </h2>
        <Info className="size-4 text-muted-foreground" />
      </div>

      {insights.map((item) => {
        const Icon = iconMap[item.icon as keyof typeof iconMap]
        const s = toneStyles[item.tone]
        return (
          <div
            key={item.title}
            className={cn(
              "rounded-2xl border bg-gradient-to-br to-transparent p-4 backdrop-blur-xl",
              s.card,
            )}
          >
            <div className="flex items-center gap-2">
              <Icon className={cn("size-[18px]", s.icon)} />
              <h3 className={cn("text-sm font-semibold", s.icon)}>{item.title}</h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
            <button
              className={cn(
                "mt-3 flex items-center gap-1 text-sm font-medium transition-opacity hover:opacity-80",
                s.link,
              )}
            >
              View Details
              <ChevronRight className="size-4" />
            </button>
          </div>
        )
      })}
    </aside>
  )
}
