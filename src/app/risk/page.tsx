'use client';

import { Sidebar } from '@/components/sidebar';
import RiskManagement from '@/components/risk/RiskManagement';

export default function RiskPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1 w-[calc(100%-232px)] ml-[232px] overflow-y-auto custom-scrollbar">
        <RiskManagement />
      </main>
    </div>
  );
}

