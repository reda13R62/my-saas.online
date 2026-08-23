'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit3, TrendingUp, MessageSquare, Hash, BarChart3, Maximize2, X } from 'lucide-react';
import { getSelectedTrade, type TradeEntry } from '@/lib/trade-store';

const TAG_COLORS = [
  { color: '#60a5fa', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.28)' },
  { color: '#2dd4bf', bg: 'rgba(20,184,166,0.12)', border: 'rgba(20,184,166,0.28)' },
  { color: '#fb923c', bg: 'rgba(249,115,22,0.12)', border: 'rgba(249,115,22,0.28)' },
  { color: '#22c55e', bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.28)' },
  { color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', border: 'rgba(167,139,250,0.28)' },
];

export default function TradeDetails() {
  const [trade, setTrade] = useState<TradeEntry>(() => getSelectedTrade());
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    const handler = () => setTrade({ ...getSelectedTrade() });
    window.addEventListener('trade-selected', handler);
    return () => window.removeEventListener('trade-selected', handler);
  }, []);

  // Close the zoom modal when the user presses Escape.
  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    // Lock background scroll while open.
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [zoomOpen]);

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

  // Full field list shown in the zoom/expand view (all available trade details).
  const zoomRows = [
    { label: 'Symbol', value: trade.symbol },
    { label: 'Direction', value: trade.direction },
    { label: 'Account', value: trade.account ?? '—' },
    { label: 'Market', value: trade.market ?? '—' },
    { label: 'Instrument', value: trade.symbol },
    { label: 'Timeframe', value: trade.timeframe ?? '—' },
    { label: 'Session', value: trade.session ?? '—' },
    { label: 'Strategy', value: trade.strategy ?? '—' },
    { label: 'Trend', value: trade.trend ?? '—' },
    { label: 'News Impact', value: trade.newsImpact ?? '—' },
    { label: 'Entry Price', value: trade.entryPrice },
    { label: 'Entry Time', value: trade.entryTime },
    { label: 'Exit Price', value: trade.exitPrice },
    { label: 'Exit Time', value: trade.exitTime },
    { label: 'Stop Loss', value: trade.stopLoss },
    { label: 'Take Profit', value: trade.takeProfit },
    { label: 'Lot Size', value: trade.lotSize ?? '—' },
    { label: 'R:R Ratio', value: trade.rrRatio ?? '—' },
    { label: 'Duration', value: trade.duration ?? '—' },
    { label: 'Risk', value: trade.risk },
    { label: 'Spread', value: trade.spread ?? '—' },
    { label: 'Commission', value: trade.commission ?? '—' },
    { label: 'Net P&L', value: trade.pnlLabel },
    { label: 'Reason', value: trade.reason ?? '—' },
  ];

  return (
    <>
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="flex items-center gap-[10px] px-[18px] py-[14px] border-b border-border shrink-0">
        <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)' }}>
          <BarChart3 size={14} color="#f97316" />
        </div>
        <span className="flex-1 text-sm font-extrabold text-white tracking-wide uppercase">TRADE DETAILS</span>
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          title="View full details"
          className="flex items-center gap-[5px] text-[11px] font-semibold cursor-pointer transition-opacity hover:opacity-80"
          style={{ color: '#f97316', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: 6, padding: '4px 10px' }}
        >
          <Maximize2 size={11} /> View
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto">
        {/* Details Grid */}
        <div className="px-[18px] py-4 border-b border-border">
          <div className="flex flex-col gap-[14px]">
            {detailRows.map(({ label, value, label2, value2 }) => (
              <div key={label} className="flex gap-4 items-start">
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</div>
                  <div className={`text-[12.5px] leading-relaxed ${label === 'Reason' ? 'text-gray-400' : 'text-gray-300'}`}>
                    {value}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{label2}</div>
                  <div className="text-[12.5px] leading-relaxed" style={{ color: label2 === 'Commission' ? '#ef4444' : '#e5e7eb' }}>
                    {value2}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="px-[18px] py-4 border-b border-border">
          <div className="flex justify-between items-center mb-[10px]">
            <div className="flex items-center gap-[7px]">
              <MessageSquare size={13} className="text-muted-foreground" />
              <span className="text-sm font-extrabold text-white tracking-wide uppercase">NOTES</span>
            </div>
            <button className="flex items-center gap-[5px] text-[11px] font-semibold cursor-pointer" style={{ color: '#f97316', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: 6, padding: '4px 10px' }}>
              <Edit3 size={11} /> Edit
            </button>
          </div>
          <p className="text-[12px] text-muted-foreground leading-relaxed m-0 rounded-lg p-[10px_12px]" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
            {trade.notes || 'No notes added yet.'}
          </p>
        </div>

        {/* Tags */}
        <div className="px-[18px] py-4 border-b border-border">
          <div className="flex items-center gap-[7px] mb-3">
            <Hash size={13} className="text-muted-foreground" />
            <span className="text-sm font-extrabold text-white tracking-wide uppercase">TAGS</span>
          </div>
          <div className="flex flex-wrap gap-[6px]">
            {tags.length === 0 && (
              <span className="text-[12px] text-muted-foreground/60">No tags added yet.</span>
            )}
            {tags.map((label, idx) => {
              const c = TAG_COLORS[idx % TAG_COLORS.length];
              return (
                <span key={label} className="text-[10.5px] font-semibold px-[10px] py-[4px] rounded-md whitespace-nowrap" style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}>
                  {label}
                </span>
              );
            })}
            <button className="w-[26px] h-[26px] rounded-md flex items-center justify-center cursor-pointer" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Plus size={12} className="text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Performance Impact */}
        <div className="px-[18px] py-4 border-b border-border">
          <div className="flex items-center gap-[7px] mb-[14px]">
            <TrendingUp size={13} color="#22c55e" />
            <span className="text-sm font-extrabold text-white tracking-wide uppercase">PERFORMANCE IMPACT</span>
          </div>
          <div className="flex flex-col gap-[6px]">
            {[
              { label: 'Daily P&L', value: dailyPnl },
              { label: 'Weekly P&L', value: '+$1,785.00' },
              { label: 'Monthly P&L', value: '+$3,420.00' },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between rounded-xl px-[14px] py-[10px]" style={{ background: 'rgba(34,197,94,0.03)', border: '1px solid rgba(34,197,94,0.08)' }}>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</div>
                <div className="text-[15px] font-extrabold text-green tracking-tight">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>

      {/* Zoom modal — full trade details in a large centered window */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Full details for ${trade.symbol}`}
        >
          {/* Backdrop — click to close */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setZoomOpen(false)} />

          {/* Panel */}
          <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-6 py-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)' }}>
                  <BarChart3 size={18} color="#f97316" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-base font-extrabold uppercase tracking-wide text-white">
                    TRADE DETAILS — {trade.id}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="font-semibold text-white">{trade.symbol}</span>
                    <span style={{ color: trade.direction === 'Long' ? '#22c55e' : '#ef4444' }}>{trade.direction}</span>
                    <span>{trade.entryTime} → {trade.exitTime}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="min-h-0 flex-1 overflow-y-auto p-6">
              {/* Details grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {zoomRows.map(({ label, value }) => (
                  <div key={label} className="rounded-xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">{label}</div>
                    <div className="mt-0.5 break-words text-[15px] font-semibold leading-snug text-gray-100">{value}</div>
                  </div>
                ))}
              </div>

              {/* Performance impact */}
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2">
                  <TrendingUp size={16} color="#22c55e" />
                  <span className="text-sm font-extrabold uppercase tracking-wide text-white">Performance Impact</span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { label: 'Daily P&L', value: dailyPnl },
                    { label: 'Weekly P&L', value: '+$1,785.00' },
                    { label: 'Monthly P&L', value: '+$3,420.00' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between rounded-xl px-4 py-3 sm:flex-col sm:items-start sm:gap-1" style={{ background: 'rgba(34,197,94,0.03)', border: '1px solid rgba(34,197,94,0.08)' }}>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">{label}</div>
                      <div className="text-base font-extrabold tracking-tight text-green">{value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="mt-6">
                <div className="mb-2 flex items-center gap-2">
                  <MessageSquare size={15} className="text-muted-foreground" />
                  <span className="text-sm font-extrabold uppercase tracking-wide text-white">Notes</span>
                </div>
                <p className="m-0 rounded-xl p-4 text-[14px] leading-relaxed text-muted-foreground" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {trade.notes || 'No notes added yet.'}
                </p>
              </div>

              {/* Tags */}
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2">
                  <Hash size={15} className="text-muted-foreground" />
                  <span className="text-sm font-extrabold uppercase tracking-wide text-white">Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.length === 0 && (
                    <span className="text-[13px] text-muted-foreground/60">No tags added yet.</span>
                  )}
                  {tags.map((label, idx) => {
                    const c = TAG_COLORS[idx % TAG_COLORS.length];
                    return (
                      <span key={label} className="rounded-md px-3 py-1 text-[12.5px] font-semibold whitespace-nowrap" style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}>
                        {label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}