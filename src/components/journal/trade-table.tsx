'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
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

export function TradeTable() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [trades, setTrades] = useState<TradeEntry[]>(() => getTrades());

  const refresh = () => setTrades([...getTrades()]);

  const handleRowClick = (trade: TradeEntry) => {
    setSelectedTradeId(trade.id);
    router.push('/trades');
  };

  return (
    <section>
      {showModal && (
        <AddTradeModal onClose={() => setShowModal(false)} onAdded={refresh} />
      )}

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setShowModal(true)}
          className="flex h-10 items-center gap-2 rounded-xl bg-orange-500 px-4 text-sm font-semibold text-black hover:bg-orange-400 transition-colors"
        >
          <Plus className="size-4" /> Add Trade
        </button>
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search trades..."
            className="h-10 w-full rounded-xl border border-gray-800 bg-[#0D1117] pl-9 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-orange-500/40"
          />
        </div>
        <button className="flex h-10 items-center gap-2 rounded-xl border border-gray-800 bg-[#0D1117] px-4 text-sm text-white hover:border-gray-700 transition-colors">
          <SlidersHorizontal className="size-4 text-gray-500" />
          Filters <ChevronDown className="size-4 text-gray-500" />
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-800 bg-[#0D1117]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-left">
                <th className="px-5 py-3 text-xs font-semibold text-gray-400">Symbol</th>
                <th className="px-3 py-3 text-xs font-semibold text-gray-400">Entry<br /><span className="font-normal text-gray-600">Price</span></th>
                <th className="px-3 py-3 text-xs font-semibold text-gray-400"><br /><span className="font-normal text-gray-600">Time</span></th>
                <th className="px-3 py-3 text-xs font-semibold text-gray-400">Exit<br /><span className="font-normal text-gray-600">Price</span></th>
                <th className="px-3 py-3 text-xs font-semibold text-gray-400"><br /><span className="font-normal text-gray-600">Time</span></th>
                <th className="px-3 py-3 text-xs font-semibold text-gray-400">SL / TP<br /><span className="font-normal text-gray-600">Stop Loss</span></th>
                <th className="px-3 py-3 text-xs font-semibold text-gray-400"><br /><span className="font-normal text-gray-600">Take Profit</span></th>
                <th className="px-3 py-3 text-xs font-semibold text-gray-400">Profit / Loss<br /><span className="font-normal text-gray-600">Amount</span></th>
                <th className="px-3 py-3 text-xs font-semibold text-gray-400">Risk %</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-400">Mood</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((t, i) => (
                <tr
                  key={`${t.id}-${i}`}
                  onClick={() => handleRowClick(t)}
                  className="border-b border-gray-800/50 transition-colors last:border-0 hover:bg-gray-800/20 cursor-pointer"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-7 items-center justify-center rounded-full bg-gray-800 text-base">{t.flag}</span>
                      <span className="font-semibold text-white">{t.symbol}</span>
                      <DirectionBadge direction={t.direction} />
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 font-medium text-white">{t.entryPrice}</td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-gray-400">{t.entryTime}</td>
                  <td className="whitespace-nowrap px-3 py-3.5 font-medium text-white">{t.exitPrice}</td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-gray-400">{t.exitTime}</td>
                  <td className="whitespace-nowrap px-3 py-3.5 font-medium text-red-500">{t.stopLoss}</td>
                  <td className="whitespace-nowrap px-3 py-3.5 font-medium text-green-500">{t.takeProfit}</td>
                  <td className={cn('whitespace-nowrap px-3 py-3.5 font-semibold', t.pnl >= 0 ? 'text-green-500' : 'text-red-500')}>{t.pnlLabel}</td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-gray-300">{t.risk}</td>
                  <td className="px-5 py-3.5 text-lg">{t.mood}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}