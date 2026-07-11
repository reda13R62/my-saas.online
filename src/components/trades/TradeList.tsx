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
    // force re-render of sibling components
    window.dispatchEvent(new CustomEvent('trade-selected', { detail: id }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '13px 14px', borderBottom: '1px solid #1f2937', flexShrink: 0,
      }}>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: '#ffffff' }}>All Trades ({trades.length})</span>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 4, fontSize: 11,
          fontWeight: 500, color: '#9ca3af', background: 'none',
          border: 'none', cursor: 'pointer', fontFamily: 'Inter,sans-serif',
        }}>
          Newest <ChevronDown size={12} />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {trades.map((t) => {
          const active = t.id === selectedId;
          return (
            <div
              key={t.id}
              onClick={() => handleClick(t.id)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '11px 14px',
                borderLeft: `3px solid ${active ? '#f97316' : 'transparent'}`,
                background: active ? 'rgba(249,115,22,0.07)' : 'transparent',
                borderBottom: '1px solid rgba(255,255,255,0.03)',
                cursor: 'pointer', transition: 'background 0.15s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <span style={{
                  display: 'flex', width: 28, height: 28,
                  alignItems: 'center', justifyContent: 'center',
                  borderRadius: '50%', background: '#1f2937',
                  fontSize: 16, flexShrink: 0,
                }}>
                  {t.flag}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#fff', lineHeight: 1 }}>
                      {t.symbol}
                    </span>
                    <span style={{
                      borderRadius: 6, padding: '2px 8px', fontSize: 12, fontWeight: 600,
                      background: t.direction === 'Long' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
                      color: t.direction === 'Long' ? '#22c55e' : '#ef4444',
                    }}>
                      {t.direction}
                    </span>
                  </div>
                  <div style={{ fontSize: 10, color: '#9ca3af' }}>
                    {t.entryPrice} → {t.exitPrice}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{
                  fontSize: 12.5, fontWeight: 700, marginBottom: 3,
                  color: t.pnl >= 0 ? '#22c55e' : '#ef4444',
                }}>
                  {t.pnlLabel}
                </div>
                <div style={{ fontSize: 10, color: '#9ca3af' }}>{t.entryTime}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ padding: '11px', textAlign: 'center', borderTop: '1px solid #1f2937', flexShrink: 0 }}>
        <button style={{
          fontSize: 11, fontWeight: 500, color: '#6b7280',
          background: 'none', border: 'none', cursor: 'pointer',
        }}>Load More</button>
      </div>
    </div>
  );
}