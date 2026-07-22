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
          <div className="relative w-[38px] h-[26px] shrink-0">
            <div className="absolute left-0 top-0 w-[26px] h-[26px] rounded-full bg-muted flex items-center justify-center text-[14px] z-[2] border-2 border-background">
              {trade.flag}
            </div>
            <div className="absolute left-[14px] top-0 w-[26px] h-[26px] rounded-full bg-muted flex items-center justify-center text-[14px] z-[1] border-2 border-background">
              🇺🇸
            </div>
          </div>
          <span className="text-[20px] font-bold text-foreground tracking-tight">{trade.symbol}</span>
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

        <div className="flex items-center gap-[9px]">
          <button className="flex h-10 items-center gap-2 rounded-xl bg-orange-500 px-4 text-sm font-semibold text-black hover:bg-orange-400 transition-colors border-none">
            <Plus className="size-4" /> Add Trade
          </button>
          <button className="icon-btn"><Pencil size={13} /></button>
          <button className="icon-btn"><Copy size={13} /></button>
          <button className="icon-btn danger"><Trash2 size={13} /></button>
        </div>
      </div>

      {/* Row 2: dates */}
      <div className="flex items-center gap-1.5 px-[22px] pb-[10px]">
        <span className="text-[11.5px] text-muted-foreground">{trade.entryTime}</span>
        <span className="text-[11.5px] text-muted-foreground/60">→</span>
        <span className="text-[11.5px] text-muted-foreground">{trade.exitTime}</span>
        <span className="text-[11.5px] text-muted-foreground ml-1">{trade.id}</span>
      </div>

      {/* Row 3: 7 metrics */}
      <div className="border-t border-border grid grid-cols-7 px-[22px] py-[13px]">
        {metrics.map(({ label, value, color, neon }, i) => (
          <div key={label} className={`${i > 0 ? 'pl-5' : ''} ${i < metrics.length - 1 ? 'pr-5 border-r border-border' : ''}`}>
            <div className="text-[10px] font-bold tracking-wider text-muted-foreground mb-1.5 whitespace-nowrap">{label}</div>
            <div className="text-[15px] font-bold tracking-tight" style={{ color, textShadow: neon ? `0 0 14px ${color}60` : 'none' }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}