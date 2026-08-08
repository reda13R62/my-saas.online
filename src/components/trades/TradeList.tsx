'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getTrades, getSelectedTradeId, setSelectedTradeId } from '@/lib/trade-store';

export default function TradeList() {
  const [selectedId, setSelectedId] = useState(() => getSelectedTradeId());
  const [trades] = useState(() => getTrades());

  const handleClick = (id: string) => {
    setSelectedTradeId(id);
    setSelectedId(id);
    window.dispatchEvent(new CustomEvent('trade-selected', { detail: id }));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-[14px] py-[13px] border-b border-border shrink-0">
        <span className="text-sm font-extrabold text-white tracking-wide uppercase">ALL TRADES ({trades.length})</span>
        <button className="flex items-center gap-1 text-[11px] font-medium text-gray-400 bg-transparent border-none cursor-pointer">
          Newest <ChevronDown size={12} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {trades.map((t) => {
          const active = t.id === selectedId;
          return (
            <div
              key={t.id}
              onClick={() => handleClick(t.id)}
              className="flex items-center justify-between px-[14px] py-[11px] border-b border-white/5 cursor-pointer transition-colors"
              style={{
                borderLeft: `3px solid ${active ? '#f97316' : 'transparent'}`,
                background: active ? 'rgba(249,115,22,0.07)' : 'transparent',
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex w-7 h-7 items-center justify-center rounded-full bg-muted text-base shrink-0">
                  {t.flag}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[14px] font-extrabold text-white leading-none">{t.symbol}</span>
                    <span
                      className="rounded-md px-2 py-0.5 text-[12px] font-semibold"
                      style={{
                        background: t.direction === 'Long' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
                        color: t.direction === 'Long' ? '#22c55e' : '#ef4444',
                      }}
                    >
                      {t.direction}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-400 font-medium">
                    {t.entryPrice} → {t.exitPrice}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div
                  className="text-[12.5px] font-bold mb-0.5"
                  style={{ color: t.pnl >= 0 ? '#22c55e' : '#ef4444' }}
                >
                  {t.pnlLabel}
                </div>
                <div className="text-[10px] text-gray-400 font-medium">{t.entryTime}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="py-[11px] text-center border-t border-border shrink-0">
        <button className="text-[11px] font-medium text-gray-400 bg-transparent border-none cursor-pointer hover:text-white transition-colors">Load More</button>
      </div>
    </div>
  );
}