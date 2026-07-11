'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit3, TrendingUp, MessageSquare, Hash, BarChart3 } from 'lucide-react';
import { getSelectedTrade, type TradeEntry } from '@/lib/trade-store';

const TAG_COLORS = [
  { color: '#60a5fa', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.28)' },
  { color: '#2dd4bf', bg: 'rgba(20,184,166,0.12)', border: 'rgba(20,184,166,0.28)' },
  { color: '#fb923c', bg: 'rgba(249,115,22,0.12)', border: 'rgba(249,115,22,0.28)' },
  { color: '#22c55e', bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.28)' },
  { color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', border: 'rgba(167,139,250,0.28)' },
];

const sectionHeader: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: '#ffffff', letterSpacing: '0.02em' };
const labelStyle: React.CSSProperties = { fontSize: 10, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 };
const valueStyle: React.CSSProperties = { fontSize: 12.5, fontWeight: 500, color: '#e5e7eb', lineHeight: 1.4 };

export default function TradeDetails() {
  const [trade, setTrade] = useState<TradeEntry>(() => getSelectedTrade());

  useEffect(() => {
    const handler = () => setTrade({ ...getSelectedTrade() });
    window.addEventListener('trade-selected', handler);
    return () => window.removeEventListener('trade-selected', handler);
  }, []);

  const detailRows = [
    { label: 'Setup', value: trade.strategy ?? '—', label2: 'Account', value2: trade.account ?? '—' },
    { label: 'Market', value: trade.market ?? '—', label2: 'Instrument', value2: trade.symbol },
    { label: 'Trend', value: trade.trend ?? '—', label2: 'Direction', value2: trade.direction },
    { label: 'Timeframe', value: trade.timeframe ?? '—', label2: 'Entry Time', value2: trade.entryTime },
    { label: 'Session', value: trade.session ?? '—', label2: 'Exit Time', value2: trade.exitTime },
    { label: 'News Impact', value: trade.newsImpact ?? '—', label2: 'Spread', value2: trade.spread ?? '—' },
    { label: 'Reason', value: trade.reason ?? '—', label2: 'Commission', value2: trade.commission ?? '—' },
  ];

  const tags = trade.tags ?? [];
  const dailyPnl = (trade.pnl >= 0 ? '+' : '') + '$' + Math.abs(trade.pnl).toFixed(2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#0D1117' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '1px solid #1f2937', flexShrink: 0 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BarChart3 size={14} color="#f97316" />
        </div>
        <span style={sectionHeader}>Trade Details</span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>

        {/* Details Grid */}
        <div style={{ padding: '16px 18px', borderBottom: '1px solid #1f2937' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {detailRows.map(({ label, value, label2, value2 }) => (
              <div key={label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={labelStyle}>{label}</div>
                  <div style={{ ...valueStyle, color: label === 'Reason' ? '#9ca3af' : '#e5e7eb', fontSize: label === 'Reason' ? 12 : 12.5, lineHeight: label === 'Reason' ? 1.55 : 1.4 }}>
                    {value}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={labelStyle}>{label2}</div>
                  <div style={{ ...valueStyle, color: label2 === 'Commission' ? '#ef4444' : '#e5e7eb' }}>
                    {value2}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div style={{ padding: '16px 18px', borderBottom: '1px solid #1f2937' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <MessageSquare size={13} color="#9ca3af" />
              <span style={sectionHeader}>Notes</span>
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600, color: '#f97316', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}>
              <Edit3 size={11} /> Edit
            </button>
          </div>
          <p style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.7, margin: 0, background: 'rgba(255,255,255,0.02)', borderRadius: 8, padding: '10px 12px', border: '1px solid rgba(255,255,255,0.04)' }}>
            {trade.notes || 'No notes added yet.'}
          </p>
        </div>

        {/* Tags */}
        <div style={{ padding: '16px 18px', borderBottom: '1px solid #1f2937' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
            <Hash size={13} color="#9ca3af" />
            <span style={sectionHeader}>Tags</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {tags.length === 0 && (
              <span style={{ fontSize: 12, color: '#6b7280' }}>No tags added yet.</span>
            )}
            {tags.map((label, idx) => {
              const c = TAG_COLORS[idx % TAG_COLORS.length];
              return (
                <span key={label} style={{ fontSize: 10.5, fontWeight: 600, padding: '4px 10px', borderRadius: 6, background: c.bg, border: `1px solid ${c.border}`, color: c.color, whiteSpace: 'nowrap' }}>
                  {label}
                </span>
              );
            })}
            <button style={{ width: 26, height: 26, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>
              <Plus size={12} color="#6b7280" />
            </button>
          </div>
        </div>

        {/* Performance Impact */}
        <div style={{ padding: '16px 18px', borderBottom: '1px solid #1f2937' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14 }}>
            <TrendingUp size={13} color="#22c55e" />
            <span style={sectionHeader}>Performance Impact</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              { label: 'Daily P&L', value: dailyPnl },
              { label: 'Weekly P&L', value: '+$1,785.00' },
              { label: 'Monthly P&L', value: '+$3,420.00' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(34,197,94,0.03)', border: '1px solid rgba(34,197,94,0.08)', borderRadius: 10, padding: '10px 14px' }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#22c55e', letterSpacing: '-0.3px' }}>{value}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}