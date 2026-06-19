import { ChevronDown } from 'lucide-react';
import type { Trade } from '@/types';

interface TradeListProps {
  trades: Trade[];
  selectedId: string | null;
  onSelect: (trade: Trade) => void;
}

function DirectionBadge({ direction }: { direction: Trade['direction'] }) {
  return (
    <span
      className={`inline-flex text-[10px] font-bold px-1.5 py-[2px] rounded-full uppercase tracking-wide leading-none ${
        direction === 'Long'
          ? 'bg-emerald-500/15 text-emerald-500'
          : 'bg-red-500/15 text-red-500'
      }`}
    >
      {direction}
    </span>
  );
}

function TradeRow({
  trade,
  selected,
  onClick,
}: {
  trade: Trade;
  selected: boolean;
  onClick: () => void;
}) {
  const positive = trade.pnl >= 0;

  const fmt = (p: number) => {
    if (trade.symbol === 'NAS100' || trade.symbol === 'BTCUSD')
      return p.toLocaleString('en-US', { maximumFractionDigits: 2 });
    if (trade.symbol.includes('JPY')) return p.toFixed(3);
    return p.toFixed(5);
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left px-3 py-2.5 transition-all duration-150
        ${selected
          ? 'bg-white/[0.03] border-l-[3px] border-l-orange-500 border-b border-gray-800/40'
          : 'hover:bg-white/[0.015] border-l-[3px] border-l-transparent border-b border-gray-800/40'
        }
      `}
      style={{ maxHeight: '72px' }}
    >
      <div className="flex items-center gap-2.5">
        {/* Flag icon */}
        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-[15px] shrink-0">
          {trade.flag}
        </div>

        {/* Middle column */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[13px] font-bold text-white leading-none">{trade.symbol}</span>
            <DirectionBadge direction={trade.direction} />
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-[10px] text-gray-500 font-mono-num truncate">
              {fmt(trade.entryPrice)}
            </span>
            <span className="text-[9px] text-gray-700">→</span>
            <span className="text-[10px] text-gray-500 font-mono-num truncate">
              {fmt(trade.exitPrice)}
            </span>
          </div>
        </div>

        {/* Right: P&L + date */}
        <div className="text-right shrink-0">
          <div
            className={`text-[14px] font-bold font-mono-num leading-none ${
              positive ? 'text-emerald-500' : 'text-red-500'
            }`}
          >
            {positive ? '+' : ''}${Math.abs(trade.pnl).toLocaleString()}
          </div>
          <div className="text-[9px] text-gray-600 mt-0.5 leading-none whitespace-nowrap">
            {trade.entryTime}
          </div>
        </div>
      </div>
    </button>
  );
}

export default function TradeList({ trades, selectedId, onSelect }: TradeListProps) {
  return (
    <div className="flex flex-col w-[262px] h-full bg-[#141414]">

      {/* Header */}
      <div className="flex items-center justify-between px-3 h-[52px] border-b border-gray-800/50 shrink-0">
        <span className="text-[15px] font-semibold text-white">
          All Trades{' '}
          <span className="text-gray-500 font-medium">(128)</span>
        </span>
        <button className="flex items-center gap-1 px-2 py-1 rounded text-[11px] text-gray-500 hover:text-gray-300 transition-colors font-medium bg-[#1a1a1a]">
          Newest
          <ChevronDown size={11} />
        </button>
      </div>

      {/* Trade rows — scrollable */}
      <div className="flex-1 overflow-y-auto">
        {trades.map((trade) => (
          <TradeRow
            key={trade.id}
            trade={trade}
            selected={trade.id === selectedId}
            onClick={() => onSelect(trade)}
          />
        ))}
        <button className="w-full py-3 text-[11px] text-gray-600 hover:text-gray-400 transition-colors text-center">
          Load More
        </button>
      </div>
    </div>
  );
}