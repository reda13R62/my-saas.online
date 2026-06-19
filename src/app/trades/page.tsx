"use client";

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Header } from '@/components/header';
import TradeList from '@/components/trades/TradeList'; 
import TradeDetail from '@/components/trades/TradeDetail';
import { mockTrades } from '@/data/trades';
import type { Trade } from '@/types';

export default function TradesPage() {
  const [selectedTrade, setSelectedTrade] = useState<Trade>(mockTrades[0]);

  return (
    <div className="min-h-screen bg-[#111111] font-sans antialiased">
      <Sidebar />
      <main className="ml-[232px]">
        <Header />
        
        <div className="px-6 pb-6">
          {/* Page Title */}
          <div className="mb-5">
            <h1 className="text-[22px] font-bold text-white">Trades</h1>
            <p className="text-[13px] text-white/45 mt-0.5">
              Review your trading activity and analyze each trade in detail.
            </p>
          </div>

          {/* 3-column layout */}
          <div className="flex gap-3">
            {/* Left sidebar — trade list (280px) */}
            <div className="w-[280px] shrink-0 overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}>
              <TradeList
                trades={mockTrades}
                selectedId={selectedTrade?.id ?? null}
                onSelect={setSelectedTrade}
              />
            </div>

            {/* Main content — trade detail (flex-1) */}
            <div className="flex-1 min-w-0 overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}>
              {selectedTrade ? (
                <TradeDetail trade={selectedTrade} />
              ) : (
                <div className="flex items-center justify-center min-h-[400px]">
                  <p className="text-white/45 text-[14px]">Select a trade to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}