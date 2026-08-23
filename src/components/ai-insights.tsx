"use client"

import { useRouter } from "next/navigation"
import { Sparkles, AlertTriangle, CheckCircle2, Clock, ArrowRight, type LucideIcon } from "lucide-react"
import { aiInsightsData, type AIInsightStatus } from "@/lib/ai-insights-data"
import { cn } from "@/lib/utils"

// Status → icon + color mapping. Mirrors the Key Insights page so the same
// insight carries the same severity color in both surfaces (danger = red,
// positive = emerald, info = sky, warning = amber).
const STATUS_META: Record<
  AIInsightStatus,
  { icon: LucideIcon; iconBg: string; iconGlow: string; iconColor: string; badge: string; dot: string }
> = {
  danger: {
    icon: AlertTriangle,
    iconBg: "bg-red-500/20",
    iconGlow: "shadow-[0_0_12px_rgba(239,68,68,0.35)]",
    iconColor: "text-red-500",
    badge: "border-red-500/25 bg-red-500/10 text-red-400",
    dot: "bg-red-400",
  },
  warning: {
    icon: AlertTriangle,
    iconBg: "bg-amber-500/20",
    iconGlow: "shadow-[0_0_12px_rgba(245,158,11,0.35)]",
    iconColor: "text-amber-500",
    badge: "border-amber-500/25 bg-amber-500/10 text-amber-400",
    dot: "bg-amber-400",
  },
  positive: {
    icon: CheckCircle2,
    iconBg: "bg-emerald-500/20",
    iconGlow: "shadow-[0_0_12px_rgba(16,185,129,0.35)]",
    iconColor: "text-emerald-500",
    badge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
    dot: "bg-emerald-400",
  },
  info: {
    icon: Clock,
    iconBg: "bg-sky-500/20",
    iconGlow: "shadow-[0_0_12px_rgba(14,165,233,0.35)]",
    iconColor: "text-sky-500",
    badge: "border-sky-500/25 bg-sky-500/10 text-sky-400",
    dot: "bg-sky-400",
  },
}

function GlowingBrain() {
  return (
    <div className="relative w-12 h-10 shrink-0">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-orange rounded-full blur-2xl opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-amber-500 rounded-full blur-xl opacity-30" />
      
      <svg viewBox="0 0 96 80" className="relative w-full h-full drop-shadow-[0_0_10px_rgba(249,115,22,0.6)]" fill="none">
        <defs>
          <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="40%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <filter id="brainGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <ellipse cx="38" cy="40" rx="20" ry="26" fill="url(#brainGrad)" filter="url(#brainGlow)" />
        <ellipse cx="58" cy="40" rx="20" ry="26" fill="url(#brainGrad)" filter="url(#brainGlow)" />
        <path d="M25 28 Q32 22 40 28" stroke="#fde68a" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M22 40 Q32 34 42 40" stroke="#fde68a" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M25 52 Q32 46 40 52" stroke="#fde68a" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M56 28 Q64 22 71 28" stroke="#fde68a" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M54 40 Q64 34 74 40" stroke="#fde68a" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M56 52 Q64 46 71 52" stroke="#fde68a" strokeWidth="1.5" fill="none" opacity="0.5" />
        <ellipse cx="48" cy="40" rx="5" ry="16" fill="#fdba74" opacity="0.6" />
        <circle cx="30" cy="32" r="2" fill="#fff" opacity="0.6" />
        <circle cx="66" cy="32" r="2" fill="#fff" opacity="0.6" />
        <circle cx="48" cy="24" r="2" fill="#fff" opacity="0.6" />
        <circle cx="48" cy="56" r="2" fill="#fff" opacity="0.6" />
        <circle cx="34" cy="48" r="1.5" fill="#fff" opacity="0.4" />
        <circle cx="62" cy="48" r="1.5" fill="#fff" opacity="0.4" />
        <line x1="30" y1="32" x2="48" y2="24" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
        <line x1="66" y1="32" x2="48" y2="24" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
        <line x1="30" y1="32" x2="34" y2="48" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
        <line x1="66" y1="32" x2="62" y2="48" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
      </svg>
    </div>
  )
}

export function AIInsights() {
  const router = useRouter()

  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-800 bg-[#0D1117] p-5 transition-all hover:border-gray-700">
      {/* Header */}
      <div className="mb-2 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles className="h-4 w-4 shrink-0 text-orange" />
          <h3 className="min-w-0 break-words text-[11px] font-bold uppercase tracking-[0.15em] text-white">
            AI Insights
          </h3>
        </div>
        <GlowingBrain />
      </div>

      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
        Personalized insights based on your trading behavior.
      </p>

      {/* Insight items */}
      <div className="flex flex-1 flex-col gap-2.5">
        {aiInsightsData.insights.map((insight) => {
          const meta = STATUS_META[insight.status]
          const preview = insight.preview
          if (!preview) return null
          const Icon = meta.icon
          return (
            <div
              key={insight.id}
              className="flex items-start gap-3 rounded-xl border border-gray-800/50 bg-[#161b22] p-3.5"
            >
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                  meta.iconBg,
                  meta.iconGlow,
                )}
              >
                <Icon className={`h-4.5 w-4.5 ${meta.iconColor}`} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="min-w-0 break-words text-sm font-semibold text-orange">{preview.title}</h4>
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                      meta.badge,
                    )}
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
                    {preview.badge}
                  </span>
                </div>
                <p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground">
                  {preview.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer button */}
      <button
        type="button"
        onClick={() => router.push("/ai-insights")}
        className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl border border-orange/40 bg-orange px-4 py-3 text-sm font-bold text-primary-foreground shadow-[0_0_24px_-8px_rgba(255,122,0,0.7)] transition-all hover:border-orange/60 hover:bg-orange/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/40"
      >
        <span>View Detailed Analysis</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </button>
    </div>
  )
}