export type Trade = {
  symbol: string
  flag: string
  direction: "Long" | "Short"
  entryPrice: string
  entryTime: string
  exitPrice: string
  exitTime: string
  stopLoss: string
  takeProfit: string
  pnl: number
  pnlLabel: string
  risk: string
  mood: string
}

export const stats = [
  { label: "Total Trades", value: "128", icon: "candles", tone: "orange" as const },
  { label: "Win Rate", value: "62.5%", icon: "target", tone: "orange" as const },
  { label: "Total P&L", value: "+$7,892.45", icon: "dollar", tone: "green" as const },
  { label: "Expectancy", value: "$61.66", icon: "activity", tone: "orange" as const },
]

export const trades: Trade[] = [
  {
    symbol: "EURUSD",
    flag: "🇪🇺",
    direction: "Long",
    entryPrice: "1.08745",
    entryTime: "May 24, 09:15",
    exitPrice: "1.09215",
    exitTime: "May 24, 13:42",
    stopLoss: "1.08300",
    takeProfit: "1.09500",
    pnl: 670,
    pnlLabel: "+$670.00",
    risk: "1.20%",
    mood: "😀",
  },
  {
    symbol: "XAUUSD",
    flag: "🥇",
    direction: "Short",
    entryPrice: "2,345.80",
    entryTime: "May 25, 10:05",
    exitPrice: "2,338.20",
    exitTime: "May 25, 15:20",
    stopLoss: "2,352.50",
    takeProfit: "2,334.00",
    pnl: -540,
    pnlLabel: "-$540.00",
    risk: "1.00%",
    mood: "☹️",
  },
  {
    symbol: "GBPUSD",
    flag: "🇬🇧",
    direction: "Long",
    entryPrice: "1.27460",
    entryTime: "May 27, 08:30",
    exitPrice: "1.27905",
    exitTime: "May 27, 11:45",
    stopLoss: "1.27100",
    takeProfit: "1.28050",
    pnl: 630,
    pnlLabel: "+$630.00",
    risk: "1.10%",
    mood: "😄",
  },
  {
    symbol: "NAS100",
    flag: "🇺🇸",
    direction: "Short",
    entryPrice: "18,734.50",
    entryTime: "May 28, 14:00",
    exitPrice: "18,689.00",
    exitTime: "May 28, 16:10",
    stopLoss: "18,812.00",
    takeProfit: "18,650.00",
    pnl: -645,
    pnlLabel: "-$645.00",
    risk: "1.30%",
    mood: "😐",
  },
  {
    symbol: "USDJPY",
    flag: "🇯🇵",
    direction: "Long",
    entryPrice: "156.245",
    entryTime: "May 29, 07:50",
    exitPrice: "156.745",
    exitTime: "May 29, 10:25",
    stopLoss: "155.850",
    takeProfit: "156.950",
    pnl: 630,
    pnlLabel: "+$630.00",
    risk: "1.00%",
    mood: "😄",
  },
  {
    symbol: "BTCUSD",
    flag: "🟠",
    direction: "Long",
    entryPrice: "67,245.00",
    entryTime: "May 30, 12:10",
    exitPrice: "68,565.00",
    exitTime: "May 30, 18:35",
    stopLoss: "66,200.00",
    takeProfit: "68,800.00",
    pnl: 1660,
    pnlLabel: "+$1,660.00",
    risk: "1.50%",
    mood: "😍",
  },
  {
    symbol: "EURJPY",
    flag: "🇪🇺",
    direction: "Short",
    entryPrice: "169.850",
    entryTime: "May 31, 09:05",
    exitPrice: "169.350",
    exitTime: "May 31, 12:40",
    stopLoss: "170.250",
    takeProfit: "169.000",
    pnl: 630,
    pnlLabel: "+$630.00",
    risk: "1.00%",
    mood: "😄",
  },
  {
    symbol: "US30",
    flag: "🇺🇸",
    direction: "Long",
    entryPrice: "38,915.00",
    entryTime: "Jun 3, 10:20",
    exitPrice: "39,185.00",
    exitTime: "Jun 3, 13:15",
    stopLoss: "38,650.00",
    takeProfit: "39,300.00",
    pnl: 360,
    pnlLabel: "+$360.00",
    risk: "0.80%",
    mood: "😌",
  },
]

export const insights = [
  {
    tone: "orange" as const,
    icon: "warning",
    title: "Overtrading Detected",
    description:
      "You took 28 trades this week, 18% above your average. Consider focusing on higher-quality setups.",
  },
  {
    tone: "green" as const,
    icon: "shield",
    title: "Risk Management",
    description:
      "Great job! Your average risk per trade is 1.12%, well within your 1-2% target range.",
  },
  {
    tone: "blue" as const,
    icon: "clock",
    title: "Best Trading Hours",
    description:
      "You're most profitable between 08:00 - 11:00. Consider focusing your trading during these hours.",
  },
]
