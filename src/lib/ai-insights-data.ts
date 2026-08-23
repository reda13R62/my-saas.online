// ─────────────────────────────────────────────────────────────────────────────
// AI Insights — typed mock data (frontend-only for now).
//
// This is the single source of truth for the AI Insights page AND the
// "AI Insights" preview card on the Dashboard. The whole object is strongly
// typed so the mock source can be swapped for a real analytics pipeline later
// without touching the UI:
//   Supabase → trade data → analytics engine → AI analysis (see TODOs).
//
// The page only answers three questions:
//   1. HOW AM I DOING?        → score + supporting metrics
//   2. WHAT IS GOING WRONG / WELL? → overview assessment + key insights
//   3. WHAT SHOULD I DO NEXT?  → recommendation
// ─────────────────────────────────────────────────────────────────────────────

export type AIInsightStatus = "positive" | "warning" | "danger" | "info"

/** Short, data-driven copy used by the dashboard preview card (≤ ~2 lines). */
export interface AIInsightPreview {
  title: string
  description: string
  badge: string // severity / status chip, e.g. "High" | "Good" | "Best"
}

export interface AIInsight {
  id: string
  title: string
  description: string
  status: AIInsightStatus
  value?: string // emphasized data point shown under the title, e.g. "09:30–11:30"
  evidence?: string // concrete metric (or data point) backing the insight
  preview?: AIInsightPreview // concise copy for the dashboard AI Insights card
}

/** One block of the executive summary: the observation + why it matters. */
export interface AssessmentSection {
  key: "strength" | "watch-out" | "primary-focus"
  label: string // "Strength" / "Watch Out" / "Primary Focus"
  text: string
  significance: string
}

/** A single trend row in the Performance Comparison card. */
export interface ComparisonItem {
  id: string
  label: string
  value: string // e.g. "+37%", "+6 pts", "Unchanged"
  change: string // context line, e.g. "vs previous equivalent period"
  tone: "good" | "bad" | "neutral"
}

export interface AIRecommendation {
  priority: "High" | "Medium" | "Low"
  title: string
  problem: string
  impact: string
  action: string
  actionLabel: string
  actionHref: string
}

export interface AIInsightsData {
  score: number // 0–100 overall intelligence score
  status: string // short verdict, e.g. "Good Performance"
  scoreChange: number // points vs previous period (positive = improvement)
  consistency: number // 0–100
  riskDiscipline: number // 0–100
  execution: number // 0–100
  confidence: number // 0–100 AI confidence
  tradeCount: number // number of trades used for the analysis
  analysisPeriod: string // e.g. "May 2 – May 31, 2024"
  comparedWith: string // e.g. "Previous equivalent period"
  minTradesForConfidence: number // below this, conclusions are not reliable
  summary: string
  assessments: AssessmentSection[]
  insights: AIInsight[]
  recommendation: AIRecommendation
  performance: ComparisonItem[]
  whyItMatters: string
  educationalDisclaimer: string
}

/** Human label for the AI confidence percentage. */
export function confidenceLabel(confidence: number): "High" | "Medium" | "Low" {
  if (confidence >= 80) return "High"
  if (confidence >= 60) return "Medium"
  return "Low"
}

// ── Mock AI analysis ─────────────────────────────────────────────────────────
// TODO: Replace mock AI data with real trading analytics.
// TODO: Connect insights to Supabase trade history.
// TODO: Generate personalized insights from actual user trades.
// TODO: Connect recommendation engine to real performance data.
// TODO: Replace demo AI score, comparison, confidence and trade count
// with real analytics data from the backend/Supabase.

export const aiInsightsData: AIInsightsData = {
  score: 78,
  status: "Good Performance",
  scoreChange: 6,
  consistency: 82,
  riskDiscipline: 74,
  execution: 79,
  confidence: 91,
  tradeCount: 47,
  analysisPeriod: "May 2 – May 31, 2024",
  comparedWith: "Previous equivalent period (Apr 2 – Apr 30, 2024)",
  minTradesForConfidence: 20,
  summary:
    "Your trading performance is positive, but consistency remains your biggest opportunity. Your strongest results come from selective, higher-quality setups.",
  assessments: [
    {
      key: "strength",
      label: "Strength",
      text: "Your risk remained within your normal trading range, and fewer high-conviction setups produced most of your gains.",
      significance:
        "Controlled risk keeps your drawdown predictable, so a rough stretch stays inside your loss limits.",
    },
    {
      key: "watch-out",
      label: "Watch Out",
      text: "Trading frequency increases after losing periods, which historically reduces your average trade quality.",
      significance:
        "Post-loss entries tend to add lower-quality trades at exactly the moments when discipline matters the most.",
    },
    {
      key: "primary-focus",
      label: "Primary Focus",
      text: "Reduce low-quality trades after a losing streak and trade only your highest-conviction setups.",
      significance:
        "Selectivity is the single biggest lever available to raise your overall intelligence score.",
    },
  ],
  insights: [
    {
      id: "overtrading",
      title: "Overtrading Detected",
      description: "Trading frequency increased after losing periods.",
      status: "danger",
      evidence: "+37% trades vs. your monthly average",
      preview: {
        title: "Overtrading Detected",
        description: "You placed 37% more trades than your monthly average.",
        badge: "High",
      },
    },
    {
      id: "risk-discipline",
      title: "Risk Discipline",
      description: "Your risk per trade remained within your normal trading range.",
      status: "positive",
      evidence: "1.0–1.5% risk per trade across 47 trades",
      preview: {
        title: "Risk Discipline",
        description: "Your risk per trade remained within your normal range.",
        badge: "Good",
      },
    },
    {
      id: "best-window",
      title: "Best Trading Window",
      value: "09:30–11:30",
      description: "Your strongest performance window.",
      status: "info",
      evidence: "74% win rate · strongest average return",
      preview: {
        title: "Best Trading Hours",
        description: "Your strongest performance window is 09:30–11:30.",
        badge: "Best",
      },
    },
  ],
  recommendation: {
    priority: "High",
    title: "Reduce low-quality trades after a losing streak.",
    problem: "Your performance decreases when trade frequency increases after losses.",
    impact:
      "Cutting post-loss entries is expected to reduce drawdown and raise average trade quality next period.",
    action:
      "After any losing trade, activate a 15-minute cooldown and complete your setup checklist before entering another position.",
    actionLabel: "Review Losing Trades",
    actionHref: "/trades",
  },
  performance: [
    {
      id: "overtrading",
      label: "Overtrading",
      value: "+37%",
      change: "trades vs. previous equivalent period",
      tone: "bad",
    },
    {
      id: "risk-discipline",
      label: "Risk Discipline",
      value: "+6 pts",
      change: "vs. previous equivalent period",
      tone: "good",
    },
    {
      id: "best-window",
      label: "Best Trading Window",
      value: "Unchanged",
      change: "09:30–11:30 remains your strongest window",
      tone: "neutral",
    },
  ],
  whyItMatters:
    "Trading frequency increases after losses, and these trades have a lower average return than your normal setups.",
  educationalDisclaimer:
    "AI insights are educational and based on your trading history. They do not guarantee future results or profits.",
}