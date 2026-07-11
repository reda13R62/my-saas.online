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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 22px 6px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ position: 'relative', width: 38, height: 26, flexShrink: 0 }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 26, height: 26, borderRadius: '50%', background: '#1f2937', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, zIndex: 2, border: '2px solid #111318' }}>
              {trade.flag}
            </div>
            <div style={{ position: 'absolute', left: 14, top: 0, width: 26, height: 26, borderRadius: '50%', background: '#1f2937', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, zIndex: 1, border: '2px solid #111318' }}>
              🇺🇸
            </div>
          </div>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: '-0.5px' }}>{trade.symbol}</span>
          <span style={{
            fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 6,
            background: long ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
            color: long ? '#22c55e' : '#ef4444',
            border: `1px solid ${long ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)'}`,
          }}>
            {trade.direction}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <button className="flex h-10 items-center gap-2 rounded-xl bg-orange-500 px-4 text-sm font-semibold text-black hover:bg-orange-400 transition-colors" style={{ border: 'none' }}>
            <Plus className="size-4" /> Add Trade
          </button>
          <button className="icon-btn"><Pencil size={13} /></button>
          <button className="icon-btn"><Copy size={13} /></button>
          <button className="icon-btn danger"><Trash2 size={13} /></button>
        </div>
      </div>

      {/* Row 2: dates */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '2px 22px 10px 22px' }}>
        <span style={{ fontSize: 11.5, color: '#6b7280' }}>{trade.entryTime}</span>
        <span style={{ fontSize: 11.5, color: '#4b5563' }}>→</span>
        <span style={{ fontSize: 11.5, color: '#6b7280' }}>{trade.exitTime}</span>
        <span style={{ fontSize: 11.5, color: '#6b7280', marginLeft: 4 }}>{trade.id}</span>
      </div>

      {/* Row 3: 7 metrics */}
      <div style={{ borderTop: '1px solid #1f2937', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', padding: '13px 22px' }}>
        {metrics.map(({ label, value, color, neon }, i) => (
          <div key={label} style={{
            paddingLeft: i > 0 ? 20 : 0,
            paddingRight: i < metrics.length - 1 ? 20 : 0,
            borderRight: i < metrics.length - 1 ? '1px solid #1f2937' : 'none',
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: '#9ca3af', marginBottom: 6, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{label}</div>
            <div style={{ fontSize: 15, fontWeight: 700, color, textShadow: neon ? `0 0 14px ${color}60` : 'none', letterSpacing: '-0.2px' }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}