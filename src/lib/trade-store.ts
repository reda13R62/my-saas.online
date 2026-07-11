export type TradeEntry = {
  id: string;
  symbol: string;
  flag: string;
  direction: 'Long' | 'Short';
  entryPrice: string;
  entryTime: string;
  exitPrice: string;
  exitTime: string;
  stopLoss: string;
  takeProfit: string;
  pnl: number;
  pnlLabel: string;
  risk: string;
  mood: string;
  screenshots?: string[]; // base64 data URLs
  lotSize?: string;
  riskPercent?: string;
  rrRatio?: string;
  duration?: string;
  market?: string;
  timeframe?: string;
  session?: string;
  strategy?: string;
  account?: string;
  trend?: string;
  newsImpact?: string;
  spread?: string;
  commission?: string;
  reason?: string;
  notes?: string;
  tags?: string[];
};

const SYMBOL_FLAGS: Record<string, string> = {
  EURUSD: '🇪🇺', GBPUSD: '🇬🇧', USDJPY: '🇯🇵',
  XAUUSD: '🥇', NAS100: '🇺🇸', US30: '🇺🇸',
  BTCUSD: '₿', EURJPY: '🇪🇺', AUDUSD: '🇦🇺',
  USDCAD: '🇨🇦', USDCHF: '🇨🇭', NZDUSD: '🇳🇿',
};
export function getFlagForSymbol(symbol: string): string {
  return SYMBOL_FLAGS[symbol.toUpperCase()] ?? '💱';
}

let trades: TradeEntry[] = [
  {
    id: '#1247', symbol: 'EURUSD', flag: '🇪🇺', direction: 'Long',
    entryPrice: '1.08745', entryTime: 'May 24, 09:15',
    exitPrice: '1.09215', exitTime: 'May 24, 13:42',
    stopLoss: '1.08300', takeProfit: '1.09500',
    pnl: 670, pnlLabel: '+$670.00', risk: '1.20%', mood: '😀',
    lotSize: '1.20', riskPercent: '1.20', rrRatio: '1.20', duration: '4h 27m',
    market: 'Forex', timeframe: '15m', session: 'London',
    strategy: 'Breakout + Retest', account: 'Prop Firm A',
    trend: 'Bullish', newsImpact: 'Low', spread: '0.8 pips', commission: '-$7.20',
    reason: 'Break of key resistance level with strong bullish momentum and retest.',
    notes: 'Price broke the key resistance level with strong momentum and retested as support. London session provided the best liquidity and the move hit TP1.',
    tags: ['Breakout', 'Retest', 'London Session', 'High Probability'],
    screenshots: [],
  },
  {
    id: '#1246', symbol: 'XAUUSD', flag: '🥇', direction: 'Short',
    entryPrice: '2,345.80', entryTime: 'May 25, 10:05',
    exitPrice: '2,338.20', exitTime: 'May 25, 15:20',
    stopLoss: '2,352.50', takeProfit: '2,334.00',
    pnl: -540, pnlLabel: '-$540.00', risk: '1.00%', mood: '☹️',
    screenshots: [],
  },
  {
    id: '#1245', symbol: 'GBPUSD', flag: '🇬🇧', direction: 'Long',
    entryPrice: '1.27460', entryTime: 'May 27, 08:30',
    exitPrice: '1.27905', exitTime: 'May 27, 11:45',
    stopLoss: '1.27100', takeProfit: '1.28050',
    pnl: 630, pnlLabel: '+$630.00', risk: '1.10%', mood: '😄',
    screenshots: [],
  },
  {
    id: '#1244', symbol: 'NAS100', flag: '🇺🇸', direction: 'Short',
    entryPrice: '18,734.50', entryTime: 'May 28, 14:00',
    exitPrice: '18,689.00', exitTime: 'May 28, 16:10',
    stopLoss: '18,812.00', takeProfit: '18,650.00',
    pnl: -645, pnlLabel: '-$645.00', risk: '1.30%', mood: '😐',
    screenshots: [],
  },
  {
    id: '#1243', symbol: 'USDJPY', flag: '🇯🇵', direction: 'Long',
    entryPrice: '156.245', entryTime: 'May 29, 07:50',
    exitPrice: '156.745', exitTime: 'May 29, 10:25',
    stopLoss: '155.850', takeProfit: '156.950',
    pnl: 630, pnlLabel: '+$630.00', risk: '1.00%', mood: '😄',
    screenshots: [],
  },
  {
    id: '#1242', symbol: 'BTCUSD', flag: '₿', direction: 'Long',
    entryPrice: '67,245.00', entryTime: 'May 30, 12:10',
    exitPrice: '68,565.00', exitTime: 'May 30, 18:35',
    stopLoss: '66,200.00', takeProfit: '68,800.00',
    pnl: 1660, pnlLabel: '+$1,660.00', risk: '1.50%', mood: '😍',
    screenshots: [],
  },
  {
    id: '#1241', symbol: 'EURJPY', flag: '🇪🇺', direction: 'Short',
    entryPrice: '169.850', entryTime: 'May 31, 09:05',
    exitPrice: '169.350', exitTime: 'May 31, 12:40',
    stopLoss: '170.250', takeProfit: '169.000',
    pnl: 630, pnlLabel: '+$630.00', risk: '1.00%', mood: '😄',
    screenshots: [],
  },
];

let selectedTradeId = '#1247';

export const getTrades = () => trades;
export const getSelectedTradeId = () => selectedTradeId;
export const setSelectedTradeId = (id: string) => { selectedTradeId = id; };
export const getSelectedTrade = () => trades.find(t => t.id === selectedTradeId) ?? trades[0];
export const addTrade = (trade: TradeEntry) => {
  trades = [trade, ...trades];
  selectedTradeId = trade.id;
};