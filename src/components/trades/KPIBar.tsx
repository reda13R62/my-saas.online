import { BarChart2, Target, TrendingUp, Activity, Scale, Calendar, SlidersHorizontal, LayoutGrid } from 'lucide-react';
import { kpiStats } from '../data/trades';

interface KPICardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  valueClass?: string;
  iconBg?: string;
  iconGlow?: string;
  large?: boolean;
}

function KPICard({ label, value, icon, valueClass = 'text-white', iconBg = 'from-orange-500 to-orange-600', iconGlow = 'rgba(249,115,22,0.25)', large }: KPICardProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-r border-gray-800 last:border-r-0 shrink-0">
      <div className="flex flex-col gap-0.5 min-w-0">
        <div className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold whitespace-nowrap">
          {label}
        </div>
        <div className={`font-bold leading-tight font-mono-num whitespace-nowrap ${large ? 'text-[22px]' : 'text-[20px]'} ${valueClass}`}>
          {value}
        </div>
      </div>
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br ${iconBg} shrink-0`}
        style={{ boxShadow: `0 0 16px ${iconGlow}` }}
      >
        <span className="text-white">{icon}</span>
      </div>
    </div>
  );
}

export default function KPIBar() {
  const pnlPositive = kpiStats.totalPnl >= 0;

  return (
    <div className="flex items-center bg-[#0B0F19] border-b border-gray-800 overflow-x-auto min-h-[64px]">
      <KPICard
        label="Total Trades"
        value={kpiStats.totalTrades.toString()}
        icon={<BarChart2 size={16} />}
        iconBg="from-orange-500 to-orange-600"
        iconGlow="rgba(249,115,22,0.28)"
      />
      <KPICard
        label="Win Rate"
        value={`${kpiStats.winRate}%`}
        icon={<Target size={16} />}
        iconBg="from-teal-500 to-teal-600"
        iconGlow="rgba(20,184,166,0.28)"
      />
      <KPICard
        label="Total P&L"
        value={`${pnlPositive ? '+' : ''}$${kpiStats.totalPnl.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
        icon={<TrendingUp size={16} />}
        valueClass={pnlPositive ? 'text-emerald-500' : 'text-red-500'}
        iconBg={pnlPositive ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600'}
        iconGlow={pnlPositive ? 'rgba(34,197,94,0.28)' : 'rgba(239,68,68,0.28)'}
        large
      />
      <KPICard
        label="Expectancy"
        value={`$${kpiStats.expectancy.toFixed(2)}`}
        icon={<Activity size={16} />}
        iconBg="from-blue-500 to-blue-600"
        iconGlow="rgba(59,130,246,0.28)"
      />
      <KPICard
        label="Profit Factor"
        value={kpiStats.profitFactor.toFixed(2)}
        icon={<Scale size={16} />}
        iconBg="from-orange-400 to-orange-500"
        iconGlow="rgba(249,115,22,0.22)"
      />

      <div className="flex-1" />

      {/* Date Range + Filters */}
      <div className="flex items-center gap-2 px-4 shrink-0">
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-700 bg-gray-800 hover:bg-gray-700 transition-colors text-[11px] text-gray-400 font-medium">
          <Calendar size={12} className="text-gray-500" />
          <span>{kpiStats.dateRange}</span>
        </button>
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-700 bg-gray-800 hover:bg-gray-700 transition-colors text-[11px] text-gray-400 font-medium">
          <SlidersHorizontal size={12} className="text-gray-500" />
          <span>Filters</span>
        </button>
        <button className="flex items-center justify-center w-7 h-7 rounded-lg border border-gray-700 bg-gray-800 hover:bg-gray-700 transition-colors text-gray-500 hover:text-gray-400">
          <LayoutGrid size={13} />
        </button>
      </div>
    </div>
  );
}