import Sidebar from '@/components/sidebar';
import TopBar from '@/components/trades/TopBar';
import TradeList from '@/components/trades/TradeList';
import TradeHeader from '@/components/trades/TradeHeader';
import TradeChart from '@/components/trades/TradeChart';
import TradeStats from '@/components/trades/TradeStats';
import TradeDetails from '@/components/trades/TradeDetails';

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-background" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sidebar />

      <div className="flex flex-1 min-w-0 flex-col overflow-hidden ml-[232px]">
        <TopBar />

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-hidden flex gap-2.5 p-[10px_12px]">

          {/* Col 1: Trade List */}
          <div className="w-[262px] shrink-0 bg-card border border-border rounded-xl overflow-hidden flex flex-col">
            <TradeList />
          </div>

          {/* Col 2+3: right of trade list */}
          <div className="flex-1 min-w-0 flex flex-col gap-2.5 overflow-hidden">

            {/* Trade Header card — spans full width of col2+3 */}
            <div className="shrink-0 bg-card border border-border rounded-xl overflow-hidden">
              <TradeHeader />
            </div>

            {/* Below header: screenshot+stats (center) | details (right) */}
            <div className="flex-1 min-h-0 flex gap-2.5 overflow-hidden">

              {/* Center column: screenshot + stats */}
              <div className="flex-1 min-w-0 flex flex-col gap-2.5 overflow-hidden">

                {/* Trade Screenshot card */}
                <div className="flex-1 min-h-0 bg-card border border-border rounded-xl overflow-hidden flex flex-col">
                  <TradeChart />
                </div>

                {/* Trade Stats card */}
                <div className="shrink-0 bg-card border border-border rounded-xl overflow-hidden">
                  <TradeStats />
                </div>

              </div>

              {/* Right column: Trade Details — same top as screenshot, same bottom as stats */}
              <div className="w-[300px] shrink-0 bg-card border border-border rounded-xl overflow-y-auto">
                <TradeDetails />
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
