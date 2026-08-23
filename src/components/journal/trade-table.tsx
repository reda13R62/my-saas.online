'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Search, SlidersHorizontal, ChevronDown, X, Check } from 'lucide-react';
import { getTrades, setSelectedTradeId, type TradeEntry } from '@/lib/trade-store';
import { cn } from '@/lib/utils';
import AddTradeModal from './AddTradeModal';

function DirectionBadge({ direction }: { direction: TradeEntry['direction'] }) {
  const long = direction === 'Long';
  return (
    <span className={cn(
      'rounded-md px-2 py-0.5 text-xs font-semibold',
      long ? 'bg-green-500/15 text-green-500' : 'bg-red-500/15 text-red-500'
    )}>
      {direction}
    </span>
  );
}

type FilterState = {
  direction: 'All' | 'Long' | 'Short';
  outcome: 'All' | 'win' | 'loss';
  risk: 'All' | 'low' | 'medium' | 'high';
};

const FILTERS_EMPTY: FilterState = { direction: 'All', outcome: 'All', risk: 'All' };

function riskPercent(risk: string): number {
  return parseFloat(String(risk).replace('%', '')) || 0;
}

function matchesRisk(t: TradeEntry, risk: FilterState['risk']): boolean {
  if (risk === 'All') return true;
  const r = riskPercent(t.risk);
  if (risk === 'low') return r < 1;
  if (risk === 'medium') return r >= 1 && r <= 1.5;
  return r > 1.5;
}

function SegmentGroup<T extends string>({ label, value, onChange, options }: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">{label}</p>
      <div className="flex flex-wrap gap-1 rounded-lg bg-[#0D1117] p-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              'flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors',
              value === opt.value
                ? 'bg-orange-500 text-black shadow-md'
                : 'text-gray-400 hover:bg-gray-800/70 hover:text-white'
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TradeTable() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [trades, setTrades] = useState<TradeEntry[]>(() => getTrades());
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>(FILTERS_EMPTY);

  const refresh = () => setTrades([...getTrades()]);

  const activeCount =
    (filters.direction !== 'All' ? 1 : 0) +
    (filters.outcome !== 'All' ? 1 : 0) +
    (filters.risk !== 'All' ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const isFiltering = activeCount > 0;

  const filtered = trades.filter((t) => {
    const q = query.trim().toLowerCase();
    if (q && !`${t.symbol} ${t.direction}`.toLowerCase().includes(q)) return false;
    if (filters.direction !== 'All' && t.direction !== filters.direction) return false;
    if (filters.outcome !== 'All') {
      const win = t.pnl >= 0;
      if (filters.outcome === 'win' && !win) return false;
      if (filters.outcome === 'loss' && win) return false;
    }
    return matchesRisk(t, filters.risk);
  });

  const handleRowClick = (trade: TradeEntry) => {
    setSelectedTradeId(trade.id);
    router.push('/trades');
  };

  return (
    <section>
      {showModal && (
        <AddTradeModal onClose={() => setShowModal(false)} onAdded={refresh} />
      )}

      <div className="relative mb-4 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setShowModal(true)}
          className="flex h-10 items-center gap-2 rounded-xl bg-orange-500 px-4 text-sm font-semibold text-black transition-colors hover:bg-orange-400"
        >
          <Plus className="size-4" /> Add Trade
        </button>
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by symbol or direction..."
            className="h-10 w-full rounded-xl border border-gray-800 bg-[#0D1117] pl-9 pr-9 text-sm text-white outline-none placeholder:text-gray-500 focus:border-orange-500/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-white"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className={cn(
              'flex h-10 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors',
              showFilters || isFiltering
                ? 'border-orange-500/50 bg-orange-500/10 text-orange-300'
                : 'border-gray-800 bg-[#0D1117] text-white hover:border-gray-700'
            )}
          >
            <SlidersHorizontal className={cn('size-4', isFiltering ? 'text-orange-400' : 'text-gray-500')} />
            Filters
            {isFiltering && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-500 px-1.5 text-[11px] font-bold text-black">
                {activeCount}
              </span>
            )}
            <ChevronDown className={cn('size-4 text-gray-500 transition-transform', showFilters && 'rotate-180')} />
          </button>

          {showFilters && (
            <div className="absolute right-0 top-full z-30 mt-2 w-80 rounded-2xl border border-gray-700/60 bg-[#0b0f16] p-4 shadow-2xl shadow-black/60 ring-1 ring-white/5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Filters</h3>
                <button
                  type="button"
                  onClick={() => setFilters(FILTERS_EMPTY)}
                  className="text-xs font-medium text-gray-500 transition-colors hover:text-white"
                >
                  Clear all
                </button>
              </div>
              <div className="space-y-4">
                <SegmentGroup
                  label="Direction"
                  value={filters.direction}
                  onChange={(v) => setFilters((f) => ({ ...f, direction: v }))}
                  options={[
                    { value: 'All', label: 'All' },
                    { value: 'Long', label: 'Long' },
                    { value: 'Short', label: 'Short' },
                  ]}
                />
                <SegmentGroup
                  label="Result"
                  value={filters.outcome}
                  onChange={(v) => setFilters((f) => ({ ...f, outcome: v }))}
                  options={[
                    { value: 'All', label: 'All' },
                    { value: 'win', label: 'Winners' },
                    { value: 'loss', label: 'Losers' },
                  ]}
                />
                <SegmentGroup
                  label="Risk"
                  value={filters.risk}
                  onChange={(v) => setFilters((f) => ({ ...f, risk: v }))}
                  options={[
                    { value: 'All', label: 'All' },
                    { value: 'low', label: '< 1%' },
                    { value: 'medium', label: '1–1.5%' },
                    { value: 'high', label: '> 1.5%' },
                  ]}
                />
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-gray-800 pt-3">
                <span className="text-xs text-gray-500">
                  <span className="font-semibold text-white">{filtered.length}</span> of {trades.length} trades
                </span>
                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-orange-400"
                >
                  <Check className="size-3.5" /> Apply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-800 bg-[#0D1117]">
        <table className="w-full table-fixed text-sm">
          <colgroup>
            <col className="w-[14%]" />
            <col className="w-[8%]" />
            <col className="w-[10%]" />
            <col className="w-[8%]" />
            <col className="w-[10%]" />
            <col className="w-[9%]" />
            <col className="w-[11%]" />
            <col className="w-[12%]" />
            <col className="w-[9%]" />
            <col className="w-[9%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-gray-800 text-left">
              <th className="px-3 py-3 text-xs font-semibold text-gray-400">Symbol</th>
              <th className="px-2 py-3 text-right text-xs font-semibold text-gray-400">Entry<br /><span className="font-normal text-gray-600">Price</span></th>
              <th className="px-2 py-3 text-xs font-semibold text-gray-400"><br /><span className="font-normal text-gray-600">Time</span></th>
              <th className="px-2 py-3 text-right text-xs font-semibold text-gray-400">Exit<br /><span className="font-normal text-gray-600">Price</span></th>
              <th className="px-2 py-3 text-xs font-semibold text-gray-400"><br /><span className="font-normal text-gray-600">Time</span></th>
              <th className="px-2 py-3 text-right text-xs font-semibold text-gray-400">SL / TP<br /><span className="font-normal text-gray-600">Stop Loss</span></th>
              <th className="px-2 py-3 text-right text-xs font-semibold text-gray-400"><br /><span className="font-normal text-gray-600">Take Profit</span></th>
              <th className="px-2 py-3 text-right text-xs font-semibold text-gray-400">Profit / Loss<br /><span className="font-normal text-gray-600">Amount</span></th>
              <th className="px-2 py-3 text-center text-xs font-semibold text-gray-400">Risk %</th>
              <th className="px-3 py-3 text-center text-xs font-semibold text-gray-400">Mood</th>
            </tr>
          </thead>
            <tbody>
              {filtered.map((t, i) => (
                <tr
                  key={`${t.id}-${i}`}
                  onClick={() => handleRowClick(t)}
                  className={cn(
                    'border-b border-gray-800/30 transition-colors last:border-0 cursor-pointer',
                    t.pnl >= 0
                      ? 'bg-gradient-to-r from-green-500/[0.07] via-green-500/[0.02] to-transparent shadow-[inset_3px_0_0_rgba(34,197,94,0.55)] hover:from-green-500/[0.13]'
                      : 'bg-gradient-to-r from-red-500/[0.06] via-red-500/[0.02] to-transparent shadow-[inset_3px_0_0_rgba(239,68,68,0.55)] hover:from-red-500/[0.12]'
                  )}
                >
                  <td className="px-3 py-3.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gray-800 text-sm">{t.flag}</span>
                      <span className="truncate font-semibold text-white">{t.symbol}</span>
                      <DirectionBadge direction={t.direction} />
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-2 py-3.5 text-right font-medium tabular-nums text-white">{t.entryPrice}</td>
                  <td className="whitespace-nowrap px-2 py-3.5 text-gray-400">{t.entryTime}</td>
                  <td className="whitespace-nowrap px-2 py-3.5 text-right font-medium tabular-nums text-white">{t.exitPrice}</td>
                  <td className="whitespace-nowrap px-2 py-3.5 text-gray-400">{t.exitTime}</td>
                  <td className="whitespace-nowrap px-2 py-3.5 text-right font-medium tabular-nums text-white">{t.stopLoss}</td>
                  <td className="whitespace-nowrap px-2 py-3.5 text-right font-medium tabular-nums text-white">{t.takeProfit}</td>
                  <td className={cn('whitespace-nowrap px-2 py-3.5 text-right font-semibold tabular-nums', t.pnl >= 0 ? 'text-green-500' : 'text-red-500')}>{t.pnlLabel}</td>
                  <td className="whitespace-nowrap px-2 py-3.5 text-center text-gray-300">{t.risk}</td>
                  <td className="px-3 py-3.5 text-center text-lg">{t.mood}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-10 text-center text-sm text-gray-500">
                    No trades match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
      </div>
    </section>
  );
}