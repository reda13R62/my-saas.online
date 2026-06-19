export type Status = "safe" | "warning" | "danger" | "expired"

export type Account = {
  id: string
  firm: "FTMO" | "FundedNext"
  status: Exclude<Status, "expired">
  type: string
  size: string
  profitTargetLabel: string
  profitTargetPct: number
  progressPct: number
  currentProfit: string
  drawdown: string
  drawdownPct: string
  remainingDays: number
  totalDays: number
  startedDate: string
  phase: string
}

export const summaryStats = [
  {
    key: "balance",
    label: "Total Balance",
    value: "$186,450.00",
    delta: "+ $5,230.00 (2.89%)",
    deltaTone: "positive" as const,
    icon: "wallet" as const,
  },
  {
    key: "profit",
    label: "Total Profit",
    value: "$15,230.00",
    delta: "+ $1,250.00 (8.94%)",
    deltaTone: "positive" as const,
    icon: "trending" as const,
  },
  {
    key: "risk",
    label: "Accounts at Risk",
    value: "1",
    delta: "16.67% of total",
    deltaTone: "negative" as const,
    icon: "shield" as const,
  },
  {
    key: "progress",
    label: "Avg. Progress",
    value: "63.5%",
    delta: "+ 4.2% from last week",
    deltaTone: "positive" as const,
    icon: "target" as const,
  },
]

export const overviewBreakdown = [
  { label: "Safe", count: 3, color: "var(--positive)" },
  { label: "Warning", count: 2, color: "var(--primary)" },
  { label: "Danger", count: 1, color: "var(--negative)" },
  { label: "Expired", count: 0, color: "var(--muted-foreground)" },
]

export const accounts: Account[] = [
  {
    id: "1",
    firm: "FTMO",
    status: "safe",
    type: "FTMO Challenge",
    size: "$100,000",
    profitTargetLabel: "$10,000 (10%)",
    profitTargetPct: 72,
    progressPct: 72,
    currentProfit: "$7,230.00",
    drawdown: "$5,000.00",
    drawdownPct: "(5%)",
    remainingDays: 18,
    totalDays: 30,
    startedDate: "May 15, 2024",
    phase: "Phase 1",
  },
  {
    id: "2",
    firm: "FundedNext",
    status: "warning",
    type: "Evaluation",
    size: "$50,000",
    profitTargetLabel: "$5,000 (10%)",
    profitTargetPct: 45,
    progressPct: 45,
    currentProfit: "$2,250.00",
    drawdown: "$2,500.00",
    drawdownPct: "(5%)",
    remainingDays: 7,
    totalDays: 14,
    startedDate: "May 28, 2024",
    phase: "Phase 1",
  },
  {
    id: "3",
    firm: "FTMO",
    status: "danger",
    type: "Verification",
    size: "$200,000",
    profitTargetLabel: "$20,000 (10%)",
    profitTargetPct: 92,
    progressPct: 92,
    currentProfit: "$18,450.00",
    drawdown: "$10,000.00",
    drawdownPct: "(5%)",
    remainingDays: 3,
    totalDays: 10,
    startedDate: "May 10, 2024",
    phase: "Phase 2",
  },
  {
    id: "4",
    firm: "FundedNext",
    status: "safe",
    type: "Express Funded",
    size: "$25,000",
    profitTargetLabel: "$2,500 (10%)",
    profitTargetPct: 64,
    progressPct: 64,
    currentProfit: "$1,600.00",
    drawdown: "$1,250.00",
    drawdownPct: "(5%)",
    remainingDays: 12,
    totalDays: 30,
    startedDate: "May 20, 2024",
    phase: "Phase 1",
  },
  {
    id: "5",
    firm: "FTMO",
    status: "warning",
    type: "Swing Account",
    size: "$100,000",
    profitTargetLabel: "$10,000 (10%)",
    profitTargetPct: 38,
    progressPct: 38,
    currentProfit: "$3,800.00",
    drawdown: "$5,000.00",
    drawdownPct: "(5%)",
    remainingDays: 5,
    totalDays: 14,
    startedDate: "Jun 1, 2024",
    phase: "Phase 1",
  },
  {
    id: "6",
    firm: "FundedNext",
    status: "safe",
    type: "Stellar Challenge",
    size: "$75,000",
    profitTargetLabel: "$7,500 (10%)",
    profitTargetPct: 71,
    progressPct: 71,
    currentProfit: "$5,325.00",
    drawdown: "$3,750.00",
    drawdownPct: "(5%)",
    remainingDays: 20,
    totalDays: 30,
    startedDate: "May 18, 2024",
    phase: "Phase 1",
  },
]