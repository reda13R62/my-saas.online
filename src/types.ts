export type Direction = 'Long' | 'Short';
export type Mood = 'great' | 'good' | 'neutral' | 'bad' | 'terrible';
export type Market = 'Forex' | 'Futures' | 'Crypto' | 'Stocks' | 'Indices';

export interface TradeTimeline {
  time: string;
  event: string;
  price: number;
}

export interface TradeStats {
  maxRunUp: number;
  maxDrawdown: number;
  totalVolume: string;
  holdingTime: string;
  bestPrice: number;
  worstPrice: number;
}

export interface Trade {
  id: string;
  tradeNumber: string;
  symbol: string;
  flag: string;
  market: Market;
  direction: Direction;
  entryPrice: number;
  entryTime: string;
  exitPrice: number;
  exitTime: string;
  stopLoss: number;
  takeProfit: number;
  positionSize: string;
  pnl: number;
  riskPercent: number;
  rrRatio: string;
  duration: string;
  mood: Mood;
  setup: string;
  instrument: string;
  trend: string;
  timeframe: string;
  session: string;
  newsImpact: string;
  reason: string;
  account: string;
  spread: string;
  commission: number;
  notes: string;
  tags: string[];
  screenshots: string[];
  stats: TradeStats;
  timeline: TradeTimeline[];
  dailyPnl: number;
  weeklyPnl: number;
  monthlyPnl: number;
  date: string;
}
