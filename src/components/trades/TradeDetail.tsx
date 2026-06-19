import { useState } from 'react';
import {
  Plus, Pencil, Download,
  Maximize2, ZoomIn, Tag, X,
  TrendingUp, TrendingDown, Clock, Activity, FileText,
  Copy, Trash2,
} from 'lucide-react';
import type { Trade, TradeTimeline } from '@/types';

/* ─── price formatter ─────────────────────────────────────────── */
function useFmt(trade: Trade) {
  return (p: number): string => {
    if (trade.symbol === 'NAS100')
      return p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (trade.symbol === 'BTCUSD')
      return p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (trade.symbol.includes('JPY')) return p.toFixed(3);
    return p.toFixed(5);
  };
}

/* ─── premium section card ────────────────────────────────────── */
function Card({ title, right, children }: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-800 bg-[#0B0F19] overflow-hidden"
      style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.4)' }}>
      {/* Header — subtle top accent + separate bg */}
      <div className="relative flex items-center justify-between px-5 h-11 bg-[#090C14] border-b border-gray-800">
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
        <span className="text-[13px] font-semibold text-gray-200 tracking-tight">{title}</span>
        <span className="text-gray-600">{right}</span>
      </div>
      {children}
    </div>
  );
}

/* ─── detail row inside Trade Details card ────────────────────── */
function DetailField({ label, value, cls = 'text-gray-300' }: {
  label: string; value: string; cls?: string;
}) {
  return (
    <div className="py-2.5 border-b border-gray-800/50 last:border-0">
      <div className="text-[9.5px] uppercase tracking-[0.12em] text-gray-500 font-semibold mb-1">
        {label}
      </div>
      <div className={`text-[12.5px] font-medium leading-snug ${cls}`}>{value}</div>
    </div>
  );
}

/* ─── image modal ─────────────────────────────────────────────── */
function ImageModal({ src, onClose }: { src: string; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div className="relative max-w-5xl w-full mx-4 animate-scale-in" onClick={e => e.stopPropagation()}>
        <button onClick={onClose}
          className="absolute -top-10 right-0 w-8 h-8 flex items-center justify-center rounded-xl bg-gray-800 border border-gray-700 text-gray-400 hover:text-white transition-colors">
          <X size={14} />
        </button>
        <img src={src} alt="Trade screenshot" className="w-full rounded-2xl object-cover border border-gray-800"
          style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.8)' }} />
      </div>
    </div>
  );
}

/* ─── main export ─────────────────────────────────────────────── */
export default function TradeDetail({ trade }: { trade: Trade }) {
  const [activeShot, setActiveShot] = useState(0);
  const [modal, setModal] = useState<string | null>(null);
  const fmt = useFmt(trade);

  const pnlPos = trade.pnl >= 0;
  const pnlStr = `${pnlPos ? '+' : '-'}$${Math.abs(trade.pnl).toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
  const pnlCls = pnlPos ? 'text-emerald-500' : 'text-red-500';

  return (
    <div className="p-5 space-y-4">

      {/* ══ Trade Header Card — standalone dashboard-style card ══ */}
      <div className="rounded-2xl border border-gray-800 bg-[#0B0F19] overflow-hidden">

        {/* Top row: flag, symbol, meta, actions */}
        <div className="relative px-5 py-4 bg-[#090C14] border-b border-gray-800">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
          <div className="flex items-start justify-between">
            {/* Left: flag + info */}
            <div className="flex gap-3">
              {/* Flag 36px */}
              <div className="w-9 h-9 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-[18px] shrink-0 mt-0.5">
                {trade.flag}
              </div>

              <div>
                {/* Symbol row */}
                <div className="flex items-center gap-2.5">
                  <h2 className="text-[22px] font-bold text-white leading-none tracking-tight">{trade.symbol}</h2>
                  <span className="inline-flex text-[11px] font-semibold px-2.5 py-[4px] rounded-full leading-none bg-emerald-500/15 text-emerald-500">
                    {trade.direction}
                  </span>
                </div>

                {/* Date range + trade ID */}
                <div className="flex items-center gap-2.5 mt-1.5">
                  <span className="text-[13px] text-gray-500 font-medium">
                    {trade.entryTime} → {trade.exitTime}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-gray-800 border border-gray-700 text-[10px] text-gray-500 font-mono">
                    {trade.tradeNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: action buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange text-white text-[13px] font-semibold hover:bg-orange/90 transition-colors">
                <Plus size={14} /> Add Trade
              </button>
              <button title="Edit"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-800 bg-gray-800/50 hover:bg-gray-700 transition-colors text-gray-500 hover:text-gray-300">
                <Pencil size={14} />
              </button>
              <button title="Duplicate"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-800 bg-gray-800/50 hover:bg-gray-700 transition-colors text-gray-500 hover:text-gray-300">
                <Copy size={14} />
              </button>
              <button title="Delete"
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-red-900/25 bg-red-950/15 hover:bg-red-900/20 transition-colors text-red-600/50 hover:text-red-400">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats strip — 7 equal columns with vertical dividers */}
        <div className="flex items-stretch h-[64px] overflow-x-auto">
          {([
            { label: 'ENTRY PRICE', value: fmt(trade.entryPrice) },
            { label: 'EXIT PRICE', value: fmt(trade.exitPrice) },
            { label: 'POSITION SIZE', value: trade.positionSize },
            { label: 'P/L', value: pnlStr, cls: pnlCls },
            { label: 'R:R', value: trade.rrRatio },
            { label: 'DURATION', value: trade.duration },
            { label: 'RISK %', value: `${trade.riskPercent.toFixed(2)}%` },
          ] as { label: string; value: string; cls?: string }[]).map(({ label, value, cls }, i) => (
            <div key={label}
              className={`flex flex-col items-center justify-center gap-1 px-4 flex-1 min-w-0 ${i < 6 ? 'border-r border-gray-800/60' : ''}`}>
              <span className="text-[10px] uppercase tracking-[0.12em] font-semibold text-gray-500 whitespace-nowrap">
                {label}
              </span>
              <span className={`text-[15px] font-bold font-mono-num whitespace-nowrap leading-none ${cls ?? 'text-white'}`}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ══ Body — two columns ════════════════════════════════════ */}
      <div className="flex items-start gap-4">

        {/* LEFT column */}
        <div className="flex-1 min-w-0 space-y-4">

          {/* Trade Screenshot */}
          <div className="rounded-lg bg-[#1c1c1c] overflow-hidden">
            {/* Header */}
            <div className="relative flex items-center justify-between px-4 py-3">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gray-600/30 to-transparent" />
              <span className="text-[14px] font-semibold text-white tracking-tight">Trade Screenshot</span>
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-700 text-gray-400 hover:text-gray-200 transition-colors">
                  <ZoomIn size={13} />
                </button>
                <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-700 text-gray-400 hover:text-gray-200 transition-colors">
                  <Download size={13} />
                </button>
                <button
                  onClick={() => trade.screenshots[activeShot] && setModal(trade.screenshots[activeShot])}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-700 text-gray-400 hover:text-gray-200 transition-colors"
                >
                  <Maximize2 size={13} />
                </button>
              </div>
            </div>

            {/* Main image */}
            {trade.screenshots.length > 0 ? (
              <div className="relative cursor-zoom-in overflow-hidden"
                onClick={() => setModal(trade.screenshots[activeShot])}>
                <img
                  src={trade.screenshots[activeShot]}
                  alt="Chart"
                  className="w-full h-[270px] object-cover transition-transform duration-300 hover:scale-[1.012]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              </div>
            ) : (
              <div className="h-[270px] flex items-center justify-center text-gray-500 text-[14px] bg-[#1c1c1c]">
                No screenshot uploaded
              </div>
            )}

            {/* Thumbnails strip */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-t border-gray-700/40">
              {trade.screenshots.map((src: string, i: number) => (
                <button key={i} onClick={() => setActiveShot(i)}
                  className={`w-[80px] h-[52px] rounded-lg overflow-hidden border transition-all duration-150 shrink-0 ${
                    i === activeShot
                      ? 'border-orange-400/70'
                      : 'border-gray-700 hover:border-gray-500'
                  }`}>
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
              <button className="w-[80px] h-[52px] rounded-lg border border-dashed border-gray-600 hover:border-orange-500/30 transition-colors flex flex-col items-center justify-center gap-0.5 text-gray-500 hover:text-orange-400/60 shrink-0 bg-black/20">
                <Plus size={14} />
                <span className="text-[9px] font-medium">Add Image</span>
              </button>
            </div>
          </div>

          {/* Two side-by-side panels: Trade Stats + Trade Timeline */}
          <div className="flex gap-4">
            {/* Trade Stats */}
            <div className="flex-1 rounded-lg bg-[#1c1c1c] p-4">
              <div className="relative mb-3">
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gray-600/30 to-transparent" />
                <span className="text-[14px] font-semibold text-white tracking-tight pt-3 block">Trade Stats</span>
              </div>
              <div className="space-y-0">
                {([
                  { label: 'Max Run-up',    value: `+$${trade.stats.maxRunUp.toLocaleString()}`,    cls: 'text-emerald-500' },
                  { label: 'Max Drawdown',  value: `-$${Math.abs(trade.stats.maxDrawdown).toLocaleString()}`,  cls: 'text-red-500' },
                  { label: 'Total Volume',  value: trade.stats.totalVolume,                          cls: 'text-white' },
                  { label: 'Holding Time',  value: trade.stats.holdingTime,                          cls: 'text-white' },
                  { label: 'Best Price',    value: fmt(trade.stats.bestPrice),                       cls: 'text-white' },
                  { label: 'Worst Price',   value: fmt(trade.stats.worstPrice),                      cls: 'text-white' },
                ] as { label: string; value: string; cls: string }[]).map(({ label, value, cls }, i, arr) => (
                  <div key={label}
                    className={`flex items-center justify-between py-2.5 ${i < arr.length - 1 ? 'border-b border-gray-700/40' : ''}`}>
                    <span className="text-[12px] text-gray-500">{label}</span>
                    <span className={`text-[13px] font-semibold font-mono-num ${cls}`}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trade Timeline */}
            <div className="flex-1 rounded-lg bg-[#1c1c1c] p-4">
              <div className="relative mb-3">
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gray-600/30 to-transparent" />
                <span className="text-[14px] font-semibold text-white tracking-tight pt-3 block">Trade Timeline</span>
              </div>
              <div>
                {trade.timeline.map((item: TradeTimeline, i: number) => {
                  const dotColors = [
                    'border-blue-500 bg-blue-500/20',
                    'border-blue-500 bg-blue-500/20',
                    'border-emerald-500 bg-emerald-500/20',
                    'border-emerald-500 bg-emerald-500/20',
                  ];
                  return (
                    <div key={i} className="relative flex items-start gap-3 pb-3 last:pb-0">
                      {i < trade.timeline.length - 1 && (
                        <div className="absolute left-[7.5px] top-[18px] w-px h-[calc(100%-6px)] bg-gray-700/60" />
                      )}
                      {/* dot */}
                      <div className={`w-[16px] h-[16px] rounded-full flex items-center justify-center border shrink-0 z-10 mt-0.5 ${dotColors[i] || 'border-gray-600 bg-gray-800'}`}>
                        <div className={`w-[6px] h-[6px] rounded-full ${
                          i <= 1 ? 'bg-blue-400' : 'bg-emerald-400'
                        }`} />
                      </div>
                      {/* content */}
                      <div className="flex-1 flex items-center justify-between gap-2 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-gray-500 shrink-0 w-10">{item.time}</span>
                          <span className="text-[12px] text-white truncate">{item.event}</span>
                        </div>
                        <span className="text-[12px] font-mono font-semibold text-emerald-500 shrink-0">{fmt(item.price)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT column */}
        <div className="w-[350px] shrink-0 space-y-4">

          {/* Trade Details */}
          <div className="rounded-lg bg-[#1c1c1c] p-4">
            {/* Header */}
            <div className="relative mb-4">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gray-600/30 to-transparent" />
              <span className="text-[14px] font-semibold text-white tracking-tight pt-3 block">Trade Details</span>
            </div>

            {/* 2-column grid */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-0">
              {/* Left column */}
              <div>
                {([
                  { label: 'Setup', value: trade.setup },
                  { label: 'Market', value: trade.market },
                  { label: 'Trend', value: trade.trend },
                  { label: 'Timeframe', value: trade.timeframe },
                  { label: 'Session', value: trade.session },
                  { label: 'News Impact', value: trade.newsImpact, cls: trade.newsImpact === 'High' ? 'text-red-500' : trade.newsImpact === 'Medium' ? 'text-yellow-400' : 'text-emerald-500' },
                ] as { label: string; value: string; cls?: string }[]).map(({ label, value, cls }, i, arr) => (
                  <div key={label} className={`py-2.5 ${i < arr.length - 1 ? 'border-b border-gray-700/40' : ''}`}>
                    <div className="text-[11px] uppercase tracking-[0.08em] text-gray-500 font-medium mb-1">{label}</div>
                    <div className={`text-[13px] font-medium text-white ${cls ?? ''}`}>{value}</div>
                  </div>
                ))}
              </div>

              {/* Right column */}
              <div>
                {([
                  { label: 'Account', value: trade.account },
                  { label: 'Instrument', value: trade.instrument },
                  { label: 'Direction', value: trade.direction, cls: trade.direction === 'Long' ? 'text-emerald-500' : 'text-red-500' },
                  { label: 'Entry Time', value: trade.entryTime },
                  { label: 'Exit Time', value: trade.exitTime },
                  { label: 'Spread', value: trade.spread },
                  { label: 'Commission', value: `$${trade.commission.toFixed(2)}`, cls: 'text-red-500' },
                ] as { label: string; value: string; cls?: string }[]).map(({ label, value, cls }, i, arr) => (
                  <div key={label} className={`py-2.5 ${i < arr.length - 1 ? 'border-b border-gray-700/40' : ''}`}>
                    <div className="text-[11px] uppercase tracking-[0.08em] text-gray-500 font-medium mb-1">{label}</div>
                    <div className={`text-[13px] font-medium ${cls ?? 'text-white'}`}>{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reason — full width */}
            <div className="mt-3 pt-3 border-t border-gray-700/40">
              <div className="text-[11px] uppercase tracking-[0.08em] text-gray-500 font-medium mb-1.5">Reason</div>
              <p className="text-[13px] text-white leading-relaxed">{trade.reason}</p>
            </div>
          </div>

          {/* Notes */}
          <div className="rounded-lg bg-[#1c1c1c] p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="relative flex-1">
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gray-600/30 to-transparent" />
                <span className="text-[14px] font-semibold text-white tracking-tight pt-3 block">Notes</span>
              </div>
              <button className="text-[12px] font-medium text-gray-400 px-3 py-1 rounded-md border border-gray-700 hover:border-gray-500 hover:text-white transition-colors shrink-0 ml-3">
                Edit
              </button>
            </div>
            <p className="text-[13px] text-gray-400 leading-relaxed">{trade.notes}</p>
          </div>

          {/* Tags */}
          <div className="rounded-lg bg-[#1c1c1c] p-4">
            <div className="relative mb-3">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gray-600/30 to-transparent" />
              <span className="text-[14px] font-semibold text-white tracking-tight pt-3 block">Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {trade.tags.map((tag: string) => {
                const colorMap: Record<string, { bg: string; text: string }> = {
                  'Breakout': { bg: 'bg-[#7c3aed]/20', text: 'text-[#a78bfa]' },
                  'Retest': { bg: 'bg-blue-500/20', text: 'text-blue-400' },
                  'London Session': { bg: 'bg-cyan-500/20', text: 'text-cyan-400' },
                  'High Probability': { bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
                };
                const colors = colorMap[tag] || { bg: 'bg-gray-700/50', text: 'text-gray-300' };
                return (
                  <span key={tag}
                    className={`inline-flex text-[12px] font-medium px-3 py-1 rounded-full leading-none ${colors.bg} ${colors.text}`}>
                    {tag}
                  </span>
                );
              })}
              <button className="w-7 h-7 rounded-full border border-dashed border-gray-600 hover:border-orange-500/30 flex items-center justify-center text-gray-500 hover:text-orange-400/60 transition-colors bg-transparent">
                <Plus size={13} />
              </button>
            </div>
          </div>

          {/* Performance Impact */}
          <div className="rounded-lg bg-[#1c1c1c] p-4">
            <div className="relative mb-3">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gray-600/30 to-transparent" />
              <span className="text-[14px] font-semibold text-white tracking-tight pt-3 block">Performance Impact</span>
            </div>
            <div className="flex gap-3">
              {[
                { label: 'Daily P&L',   value: trade.dailyPnl },
                { label: 'Weekly P&L',  value: trade.weeklyPnl },
                { label: 'Monthly P&L', value: trade.monthlyPnl },
              ].map(({ label, value }) => {
                const pos = value >= 0;
                return (
                  <div key={label} className="flex-1 rounded-lg bg-[#252525] p-3 text-center">
                    <div className="text-[11px] uppercase tracking-[0.08em] text-gray-500 font-medium mb-1.5">{label}</div>
                    <div className={`text-[18px] font-bold font-mono-num ${pos ? 'text-emerald-500' : 'text-red-500'}`}>
                      {pos ? '+' : '-'}${Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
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