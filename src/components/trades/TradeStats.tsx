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
    { label: 'Max Run-up', value: runup, icon: TrendingUp, color: '#22c55e' },
    { label: 'Max Drawdown', value: drawdown, icon: TrendingDown, color: '#ef4444' },
    { label: 'Total Volume', value: trade.lotSize ? `${trade.lotSize} Lots` : '—', icon: BarChart3, color: '#e5e7eb' },
    { label: 'Holding Time', value: trade.duration ?? '—', icon: Clock, color: '#e5e7eb' },
  ];

  const timeline = [
    { time: trade.entryTime?.split(', ')[1] ?? '—', event: 'Trade opened', price: trade.entryPrice, dotColor: '#60a5fa' },
    { time: trade.exitTime?.split(', ')[1] ?? '—', event: 'TP hit (100%)', price: trade.exitPrice, dotColor: '#22c55e' },
  ];

  return (
    <div style={{ display: 'flex', background: '#0D1117', borderRadius: 12, border: '1px solid #1f2937', overflow: 'hidden' }}>

      {/* Trade Stats */}
      <div style={{ flex: 1, padding: '16px 18px', borderRight: '1px solid #1f2937' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Activity size={13} color="#f97316" />
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#ffffff' }}>Trade Stats</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={11} color={color} />
              </div>
              <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color }}>{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trade Timeline */}
      <div style={{ flex: 1, padding: '16px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Target size={13} color="#f97316" />
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#ffffff' }}>Trade Timeline</span>
        </div>
        <div style={{ position: 'relative', paddingLeft: 4 }}>
          <div style={{ position: 'absolute', left: 13, top: 6, bottom: 6, width: 1.5, background: 'linear-gradient(180deg, #60a5fa 50%, #22c55e 50%)', opacity: 0.5 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {timeline.map(({ time, event, price, dotColor }) => (
              <div key={time} style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: dotColor, boxShadow: `0 0 10px ${dotColor}40`, flexShrink: 0, zIndex: 1 }} />
                <div style={{ minWidth: 36 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase' }}>{time}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 500, color: '#d1d5db' }}>{event}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: dotColor }}>{price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}