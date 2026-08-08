'use client';

import { useRef, useState, useEffect } from 'react';
import Sidebar from '@/components/sidebar';
import { Header } from '@/components/header';
import TradeList from '@/components/trades/TradeList';
import TradeHeader from '@/components/trades/TradeHeader';
import TradeChart from '@/components/trades/TradeChart';
import TradeStats from '@/components/trades/TradeStats';
import TradeDetails from '@/components/trades/TradeDetails';

export default function App() {
  // Keep the Trade Details card exactly the same height as the Trade Stats card
  // so their bottoms are aligned, and let the Details card scroll internally.
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsHeight, setStatsHeight] = useState<number>(0);

  useEffect(() => {
    const measure = () => {
      if (statsRef.current) setStatsHeight(statsRef.current.offsetHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('trade-selected', measure);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('trade-selected', measure);
    };
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar />

      <div className="flex flex-1 min-w-0 flex-col overflow-hidden lg:ml-[232px]">
        <Header />

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col gap-2.5 p-[10px_12px] lg:flex-row">

          {/* Col 1: Trade List — full width on mobile, fixed sidebar on desktop */}
          <div className="w-full shrink-0 bg-card border border-border rounded-xl overflow-hidden flex flex-col lg:w-[262px] lg:max-h-full lg:min-h-0">
            <TradeList />
          </div>

          {/* Col 2+3: below trade list on mobile, right on desktop */}
          <div className="flex-1 min-w-0 flex flex-col gap-2.5 overflow-y-auto">

            {/* Trade Header card — spans full width of col2+3 */}
            <div className="shrink-0 bg-card border border-border rounded-xl overflow-hidden">
              <TradeHeader />
            </div>

            {/* Trade Screenshot card — full width */}
            <div className="h-[200px] shrink-0 bg-card border border-border rounded-xl overflow-hidden flex flex-col sm:h-[260px]">
              <TradeChart />
            </div>

            {/* Below screenshot: Trade Stats (left) | Trade Details (right, equal height + scroll) */}
            <div className="flex flex-col gap-2.5 xl:grid xl:grid-cols-[minmax(0,1fr)_300px] xl:items-start">

              {/* Trade Stats card with TRADE STATS and TRADE TIMELINE */}
              <div ref={statsRef} className="shrink-0 bg-card border border-border rounded-xl overflow-hidden">
                <TradeStats />
              </div>

              {/* Trade Details card — height matched to the Trade Stats card, scrolls internally */}
              <div
                className="w-full shrink-0 bg-card border border-border rounded-xl flex flex-col overflow-hidden xl:w-[300px]"
                style={{ height: statsHeight > 0 ? `${statsHeight}px` : 'auto' }}
              >
                <TradeDetails />
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
