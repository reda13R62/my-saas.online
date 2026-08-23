import { Gauge, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { SectionCard } from "./section-card"
import { cn } from "@/lib/utils"
import { confidenceLabel } from "@/lib/ai-insights-data"

export interface ScoreMetric {
  id: string
  label: string
  value: number // 0–100
}

interface ScoreCardProps {
  score: number
  status: string
  scoreChange: number // points vs previous period
  metrics: ScoreMetric[]
  confidence: number // 0–100 AI confidence %
  tradeCount: number // number of trades used for the analysis
}

function ScoreRing({ score }: { score: number }) {
  const size = 150
  const stroke = 12
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const filled = (score / 100) * circumference

  return (
    <div className="relative h-[150px] w-[150px] max-w-full shrink-0">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90 drop-shadow-[0_0_20px_rgba(255,122,0,0.25)]"
        role="img"
        aria-label={`Trading intelligence score ${score} out of 100`}
      >
        <defs>
          <linearGradient id="aiScoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1b2027" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#aiScoreGradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference - filled}`}
          className="animate-in fade-in duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[34px] font-black leading-none tracking-tight text-white tabular-nums">{score}</span>
        <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-gray-500">/ 100</span>
      </div>
    </div>
  )
}

const valueTone = (value: number) => (value >= 75 ? "bg-emerald-500" : value >= 60 ? "bg-amber-500" : "bg-red-500")

export function ScoreCard({ score, status, scoreChange, metrics, confidence, tradeCount }: ScoreCardProps) {
  const statusTone = score >= 75 ? "text-emerald-400" : score >= 55 ? "text-amber-400" : "text-red-400"
  const changePositive = scoreChange >= 0

  return (
    <SectionCard title="Trading Intelligence Score" subtitle="Overall AI assessment" icon={Gauge} className="h-full">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <ScoreRing score={score} />
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 sm:justify-start">
            <p className={cn("min-w-0 break-words text-xl font-bold leading-snug tracking-tight", statusTone)}>{status}</p>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-bold",
                changePositive
                  ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-400"
                  : "border-red-500/20 bg-red-500/10 text-red-400",
              )}
            >
              {changePositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {changePositive ? `+${scoreChange}` : scoreChange} pts
            </span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">vs previous period</p>
        </div>
      </div>

      <div className="mt-6 border-t border-border/60 pt-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Score Breakdown</p>
          <span className="text-[10px] text-muted-foreground">contributors to {score}/100</span>
        </div>
        <div className="flex flex-col gap-4">
          {metrics.map((metric) => (
            <div key={metric.id} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <span className="min-w-0 truncate text-xs font-medium text-gray-400">{metric.label}</span>
                <span className="shrink-0 text-sm font-bold text-white tabular-nums">{metric.value}</span>
              </div>
              <div
                role="progressbar"
                aria-label={metric.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={metric.value}
                className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-800"
              >
                <div
                  className={cn("h-full rounded-full", valueTone(metric.value))}
                  style={{ width: `${Math.min(100, Math.max(0, metric.value))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TODO: Replace AI confidence and trade count with real analytics data. */}
      <div className="mt-5 rounded-xl border border-border/60 bg-[#0D1117] px-3 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">AI Confidence</span>
          <span className="text-[11px] font-bold text-gray-200 tabular-nums">
            {confidenceLabel(confidence)} · {confidence}%
          </span>
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">Based on {tradeCount} trades</p>
      </div>
    </SectionCard>
  )
}