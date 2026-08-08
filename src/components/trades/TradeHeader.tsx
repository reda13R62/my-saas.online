'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Copy, Trash2 } from 'lucide-react';
import { getSelectedTrade, type TradeEntry } from '@/lib/trade-store';

export default function TradeHeader() {
  const [trade, setTrade] = useState<TradeEntry>(() => getSelectedTrade());

  useEffect(() => {
    const handler = () => setTrade({ ...getSelectedTrade() });
    window.addEventListener('trade-selected', handler);
    return () => window.removeEventListener('trade-selected', handler);
  }, []);

  const metrics = [
    { label: 'ENTRY PRICE', value: trade.entryPrice, color: '#ffffff' },
    { label: 'EXIT PRICE', value: trade.exitPrice, color: '#ffffff' },
    { label: 'POSITION SIZE', value: trade.lotSize ? `${trade.lotSize} Lots` : '—', color: '#ffffff' },
    { label: 'P/L', value: trade.pnlLabel, color: trade.pnl >= 0 ? '#22c55e' : '#ef4444', neon: true },
    { label: 'R:R', value: trade.rrRatio ? `${trade.rrRatio}R` : '—', color: '#ffffff' },
    { label: 'DURATION', value: trade.duration ?? '—', color: '#ffffff' },
    { label: 'RISK %', value: trade.risk ?? '—', color: '#ffffff' },
  ];

  const long = trade.direction === 'Long';

  return (
    <div>
      {/* Row 1: symbol + actions */}
      <div className="flex items-center justify-between px-[22px] pt-[14px] pb-[6px]">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 shrink-0">
            <div className="absolute left-0 top-0 w-7 h-7 rounded-full bg-muted flex items-center justify-center text-sm z-[2] border-2 border-background">
              {trade.flag}
            </div>
            <div className="absolute left-3 top-0 w-7 h-7 rounded-full bg-muted flex items-center justify-center text-sm z-[1] border-2 border-background">
              🇺🇸
            </div>
          </div>
          <span className="text-[20px] font-extrabold text-white tracking-tight">{trade.symbol}</span>
          <span
            className="text-[11px] font-semibold px-[10px] py-[3px] rounded-md"
            style={{
              background: long ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
              color: long ? '#22c55e' : '#ef4444',
              border: `1px solid ${long ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)'}`,
            }}
          >
            {trade.direction}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex h-9 items-center gap-1.5 rounded-xl bg-orange-500 px-3 text-xs font-semibold text-black hover:bg-orange-400 transition-colors border-none sm:h-10 sm:gap-2 sm:px-4 sm:text-sm">
            <Plus className="size-3.5 sm:size-4" /> <span className="hidden sm:inline">Add Trade</span>
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground transition-colors"><Pencil size={12} /></button>
          <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground transition-colors"><Copy size={12} /></button>
          <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-destructive/30 text-destructive/70 hover:text-destructive transition-colors"><Trash2 size={12} /></button>
        </div>
      </div>

      {/* Row 2: dates */}
      <div className="flex items-center gap-1.5 px-[22px] pb-[10px]">
        <span className="text-[11px] text-gray-400 font-medium">{trade.entryTime}</span>
        <span className="text-[11px] text-gray-500">→</span>
        <span className="text-[11px] text-gray-400 font-medium">{trade.exitTime}</span>
        <span className="text-[11px] text-gray-500 ml-1">{trade.id}</span>
      </div>

      {/* Row 3: 7 metrics */}
      <div className="border-t border-border grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 px-[22px] py-[13px]">
        {metrics.map(({ label, value, color, neon }, i) => (
          <div key={label} className="py-1.5 px-2 min-w-0 flex flex-col items-center justify-center text-center border-r border-border last:border-r-0">
            <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mb-1 whitespace-nowrap">{label}</div>
            <div className="text-[15px] font-extrabold tracking-tight leading-none whitespace-nowrap" style={{ color, textShadow: neon ? `0 0 14px ${color}60` : 'none' }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}