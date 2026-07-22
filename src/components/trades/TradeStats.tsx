'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, BarChart3, Clock, Activity, Target } from 'lucide-react';
import { getSelectedTrade, type TradeEntry } from '@/lib/trade-store';

export default function TradeStats() {
  const [trade, setTrade] = useState<TradeEntry>(() => getSelectedTrade());

  useEffect(() => {
    const handler = () => setTrade({ ...getSelectedTrade() });
    window.addEventListener('trade-selected', handler);
    return () => window.removeEventListener('trade-selected', handler);
  }, []);

  const pnlPos = trade.pnl >= 0;
  const runup = pnlPos ? `+$${(Math.abs(trade.pnl) * 1.07).toFixed(2)}` : `+$${(Math.abs(trade.pnl) * 0.5).toFixed(2)}`;
  const drawdown = `-$${(Math.abs(trade.pnl) * 0.18).toFixed(2)}`;

  const stats = [
    { label: 'Max Run-up', value: runup, icon: TrendingUp, color: '#22c55e', iconBg: 'rgba(34,197,94,0.12)', iconBorder: 'rgba(34,197,94,0.25)' },
    { label: 'Max Drawdown', value: drawdown, icon: TrendingDown, color: '#ef4444', iconBg: 'rgba(239,68,68,0.12)', iconBorder: 'rgba(239,68,68,0.25)' },
    { label: 'Total Volume', value: trade.lotSize ? `${trade.lotSize} Lots` : '—', icon: BarChart3, color: '#e5e7eb', iconBg: 'rgba(255,255,255,0.04)', iconBorder: 'rgba(255,255,255,0.08)' },
    { label: 'Holding Time', value: trade.duration ?? '—', icon: Clock, color: '#e5e7eb', iconBg: 'rgba(255,255,255,0.04)', iconBorder: 'rgba(255,255,255,0.08)' },
  ];

  const timeline = [
    { time: trade.entryTime?.split(', ')[1] ?? '—', event: 'Trade opened', price: trade.entryPrice, dotColor: '#60a5fa' },
    { time: trade.exitTime?.split(', ')[1] ?? '—', event: 'TP hit (100%)', price: trade.exitPrice, dotColor: '#22c55e' },
  ];

  return (
    <div className="flex bg-card rounded-xl border border-border overflow-hidden shadow-lg shadow-black/20">
      {/* Trade Stats */}
      <div className="flex-1 px-5 py-5 border-r border-border">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', boxShadow: '0 0 14px rgba(249,115,22,0.08)' }}>
            <Activity size={14} color="#f97316" />
          </div>
          <span className="text-[14px] font-bold text-foreground tracking-tight">Trade Stats</span>
        </div>
        <div className="flex flex-col gap-3">
          {stats.map(({ label, value, icon: Icon, color, iconBg, iconBorder }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)'; }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: iconBg, border: `1px solid ${iconBorder}`, boxShadow: `0 0 12px ${iconBorder.replace('0.25', '0.08')}` }}
              >
                <Icon size={13} color={color} />
              </div>
              <div className="flex-1 flex justify-between items-center">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">{label}</span>
                <span className="text-[14px] font-extrabold tracking-tight" style={{ color }}>{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trade Timeline */}
      <div className="flex-1 px-5 py-5">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', boxShadow: '0 0 14px rgba(249,115,22,0.08)' }}>
            <Target size={14} color="#f97316" />
          </div>
          <span className="text-[14px] font-bold text-foreground tracking-tight">Trade Timeline</span>
        </div>
        <div className="relative pl-2">
          {/* Timeline vertical line with gradient */}
          <div className="absolute left-[14px] top-[8px] bottom-[8px] w-[2px] rounded-full" style={{ background: 'linear-gradient(180deg, #60a5fa 50%, #22c55e 50%)', opacity: 0.4 }} />
          <div className="flex flex-col gap-4">
            {timeline.map(({ time, event, price, dotColor }, idx) => (
              <div key={time} className="flex items-center gap-3 relative">
                {/* Dot with glow */}
                <div className="relative shrink-0 z-[1]" style={{ width: 12, height: 12 }}>
                  <div className="absolute inset-0 rounded-full" style={{ background: dotColor, opacity: 0.25, transform: 'scale(1.8)', filter: 'blur(2px)' }} />
                  <div className="w-full h-full rounded-full border-2" style={{ background: '#0D1117', borderColor: dotColor, boxShadow: `0 0 10px ${dotColor}60` }} />
                </div>
                <div className="min-w-[44px]">
                  <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">{time}</span>
                </div>
                <div className="flex-1">
                  <span className="text-[13px] font-medium text-foreground/80">{event}</span>
                </div>
                <div className="text-right">
                  <span className="text-[14px] font-extrabold tracking-tight" style={{ color: dotColor }}>{price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Bottom accent line */}
        <div className="mt-4 pt-3 border-t border-border/40 flex items-center gap-2">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border/30 to-transparent" />
        </div>
      </div>
    </div>
  );
}