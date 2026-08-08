'use client';

import { useState, useEffect, Fragment } from 'react';
import { TrendingUp, TrendingDown, BarChart3, Activity, Target } from 'lucide-react';
import { getSelectedTrade, type TradeEntry } from '@/lib/trade-store';

export default function TradeStats() {
  const [trade, setTrade] = useState<TradeEntry>(() => getSelectedTrade());

  useEffect(() => {
    const handler = () => setTrade({ ...getSelectedTrade() });
    window.addEventListener('trade-selected', handler);
    return () => window.removeEventListener('trade-selected', handler);
  }, []);

  const pnlPos = trade.pnl >= 0;

  const timeline = [
    { time: trade.entryTime?.split(', ')[1] ?? '—', event: 'Trade opened', price: trade.entryPrice, dotColor: '#60a5fa' },
    { time: trade.exitTime?.split(', ')[1] ?? '—', event: 'TP hit (100%)', price: trade.exitPrice, dotColor: '#22c55e' },
  ];

  const ladder = [
    { label: 'Target', price: trade.takeProfit ?? '—', color: '#4ade80' },
    { label: 'Exit', price: trade.exitPrice, color: pnlPos ? '#22c55e' : '#ef4444' },
    { label: 'Entry', price: trade.entryPrice, color: '#60a5fa' },
    { label: 'Stop', price: trade.stopLoss ?? '—', color: '#f87171' },
  ];

  return (
    <div className="flex min-w-0 flex-col bg-card rounded-xl border border-border overflow-hidden shadow-lg shadow-black/20">
      {/* Header: title + P/L badge */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-5 pt-4 pb-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.2), rgba(249,115,22,0.05))', border: '1px solid rgba(249,115,22,0.3)', boxShadow: '0 0 16px rgba(249,115,22,0.12)' }}>
            <Activity size={14} color="#f97316" />
          </div>
          <span className="text-sm font-extrabold text-white tracking-wide uppercase truncate">Trade Stats</span>
        </div>
        <div
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 border shrink-0"
          style={{
            background: pnlPos ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            borderColor: pnlPos ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)',
            boxShadow: pnlPos ? '0 0 12px rgba(34,197,94,0.12)' : '0 0 12px rgba(239,68,68,0.12)',
          }}
        >
          {pnlPos ? <TrendingUp size={12} color="#22c55e" /> : <TrendingDown size={12} color="#ef4444" />}
          <span className="text-xs font-extrabold tracking-tight tabular-nums" style={{ color: pnlPos ? '#22c55e' : '#ef4444' }}>
            {trade.pnlLabel}
          </span>
        </div>
      </div>

      {/* Middle: Timeline + Price Ladder — height follows content */}
      <div className="w-full px-4 sm:px-5 pb-4 sm:pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-3">
          {/* Trade Timeline */}
          <div className="flex flex-col rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)' }}>
            <div className="flex items-center gap-2 mb-3 sm:mb-4 shrink-0">
              <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)' }}>
                <Target size={13} color="#f97316" />
              </div>
              <span className="text-[11px] sm:text-xs font-extrabold text-gray-300 uppercase tracking-wider">Trade Timeline</span>
            </div>
            <div className="flex w-full min-h-0 flex-1 flex-col">
              {timeline.map(({ time, event, price, dotColor }, i) => {
                const isLast = i === timeline.length - 1;
                return (
                  <Fragment key={time}>
                    {/* Node row: dot + content */}
                    <div className="flex w-full items-start">
                      {/* Marker dot */}
                      <div className="flex w-4 shrink-0 flex-col items-center">
                        <div className="relative z-[1] mt-0.5" style={{ width: 14, height: 14 }}>
                          <div className="absolute inset-0 rounded-full" style={{ background: dotColor, opacity: 0.22, transform: 'scale(2)', filter: 'blur(3px)' }} />
                          <div className="w-full h-full rounded-full border-2" style={{ background: '#0D1117', borderColor: dotColor, boxShadow: `0 0 12px ${dotColor}66` }} />
                        </div>
                      </div>
                      {/* Content */}
                      <div className="flex min-w-0 flex-1 flex-col pl-2 sm:pl-3">
                        <div className="flex min-w-0 items-center justify-between gap-2">
                          <span className="text-[11px] sm:text-xs font-bold text-gray-400 uppercase tracking-wide whitespace-nowrap">{time}</span>
                          <span className="shrink-0 whitespace-nowrap text-[15px] sm:text-lg font-extrabold tabular-nums tracking-tight leading-none" style={{ color: dotColor }}>{price}</span>
                        </div>
                        <span className="mt-1 truncate text-xs font-medium text-gray-500">{event}</span>
                      </div>
                    </div>
                    {/* Connector that fills the space and ends at the next node */}
                    {!isLast && (
                      <div className="flex w-4 shrink-0 flex-1 flex-col items-center">
                        <div className="w-0.5 flex-1 my-1 rounded-full" style={{ background: 'rgba(255,255,255,0.14)' }} />
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </div>

          {/* Price Levels */}
          <div className="flex flex-col rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)' }}>
            <div className="flex items-center gap-2 mb-3 sm:mb-4 shrink-0">
              <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)' }}>
                <BarChart3 size={13} color="#f97316" />
              </div>
              <span className="text-[11px] sm:text-xs font-extrabold text-gray-300 uppercase tracking-wider">Price Levels</span>
            </div>
            <div className="flex w-full flex-col">
              {ladder.map(({ label, price, color }, i) => {
                const isLast = i === ladder.length - 1;
                return (
                  <div key={label} className={`flex w-full items-center gap-2 ${isLast ? 'pb-0.5' : 'pb-3 sm:pb-4'}`}>
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color, boxShadow: `0 0 8px ${color}66` }} />
                    <span className="shrink-0 whitespace-nowrap text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wider">{label}</span>
                    <div className="min-w-0 flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
                    <span
                      className="shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 text-xs sm:text-[13px] font-extrabold tabular-nums tracking-tight"
                      style={{ color, background: `${color}14`, border: `1px solid ${color}30` }}
                    >
                      {price}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}