"use client"

import { Sparkles, AlertTriangle, CheckCircle2, Clock, ArrowRight } from "lucide-react"

const insights = [
  {
    icon: AlertTriangle,
    iconBg: "bg-amber-500/20",
    iconColor: "text-amber-500",
    title: "Overtrading Detected",
    description: "You placed 37% more trades than your monthly average. Focus on quality setups and avoid impulsive entries to protect your capital.",
  },
  {
    icon: CheckCircle2,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-500",
    title: "Risk Management",
    description: "Your average risk per trade is 1.12%, well within your 1-2% target range. Great discipline — keep maintaining this consistency.",
  },
  {
    icon: Clock,
    iconBg: "bg-sky-500/20",
    iconColor: "text-sky-500",
    title: "Best Trading Hours",
    description: "You're most profitable between 9:30 AM – 11:30 AM. Consider focusing your trading sessions during this window for better results.",
  },
]

export function AIInsights() {
  return (
    <div className="w-full rounded-2xl border border-gray-800 bg-[#0D1117] p-6">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles className="h-5 w-5 text-orange-500" />
        <h3 className="text-base font-bold text-white">AI Insights</h3>
      </div>
      <p className="text-sm text-gray-400 mb-5">
        Personalized insights to help you trade better.
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-800 bg-[#161b22] p-5 flex flex-col gap-3 hover:border-gray-700 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`flex size-9 shrink-0 items-center justify-center rounded-full ${insight.iconBg}`}>
                <insight.icon className={`h-5 w-5 ${insight.iconColor}`} />
              </div>
              <h4 className={`text-sm font-bold ${insight.iconColor}`}>
                {insight.title}
              </h4>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed flex-1">
              {insight.description}
            </p>
            <button className="flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:opacity-80 transition-opacity">
              View Details
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}