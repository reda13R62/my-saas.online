'use client';

import Sidebar from '@/components/sidebar';
import RiskManagement from '@/components/risk/RiskManagement';

export default function RiskPage() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />

      <main className="flex-1 w-[calc(100%-232px)] ml-[232px] overflow-hidden h-full">
        <RiskManagement />
      </main>
    </div>
  );
}

