import {
  LayoutDashboard,
  TrendingUp,
  BookOpen,
  BarChart2,
  Calendar,
  ShieldCheck,
  Building2,
  Brain,
  FileText,
  Settings,
  Crown,
  ChevronRight,
  Flame,
  MoreHorizontal,
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: TrendingUp,      label: 'Trades', active: true },
  { icon: BookOpen,        label: 'Journal' },
  { icon: BarChart2,       label: 'Analytics' },
  { icon: Calendar,        label: 'Calendar' },
  { icon: ShieldCheck,     label: 'Risk' },
  { icon: Building2,       label: 'Prop Firms' },
  { icon: Brain,           label: 'Psychology' },
  { icon: FileText,        label: 'Reports' },
] as const;

export default function Sidebar() {
  return (
    /* h-full fills the sticky wrapper in App.tsx */
    <aside className="flex flex-col w-[176px] h-full bg-[#0d0d0d] border-r border-[#1c1c1c]">

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-[62px] border-b border-[#1c1c1c] shrink-0">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-500 to-orange-600 shrink-0"
          style={{ boxShadow: '0 0 18px rgba(249,115,22,0.35)' }}
        >
          <Flame size={17} className="text-white" />
        </div>
        <div className="leading-none">
          <div className="text-[14px] font-bold text-white tracking-tight">PropPulse</div>
          <div className="text-[9px] text-[#4b5563] uppercase tracking-[0.15em] font-semibold mt-0.5">
            TRADING
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2.5 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left
              transition-all duration-150 group border
              ${active
                ? 'bg-orange-500/[0.09] text-orange-400 border-orange-500/[0.18]'
                : 'text-[#4b5563] hover:text-[#c9c9c9] hover:bg-[#161616] border-transparent'
              }
            `}
          >
            <Icon
              size={17}
              className={`shrink-0 ${active ? 'text-orange-400' : 'group-hover:text-[#9ca3af]'}`}
            />
            <span className="text-[13px] font-medium">{label}</span>
            {active && (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0"
                style={{ boxShadow: '0 0 6px rgba(249,115,22,0.7)' }} />
            )}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-2 pb-3 space-y-1 shrink-0">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-[#4b5563] hover:text-[#c9c9c9] hover:bg-[#161616] transition-all duration-150 border border-transparent">
          <Settings size={17} className="shrink-0" />
          <span className="text-[13px] font-medium">Settings</span>
        </button>

        {/* Upgrade */}
        <div className="mx-0.5 p-3.5 rounded-xl border border-orange-500/[0.14] bg-gradient-to-br from-orange-500/[0.06] to-transparent">
          <div className="flex items-center gap-2 mb-1.5">
            <Crown size={13} className="text-orange-400 shrink-0" />
            <span className="text-[11px] font-semibold text-orange-300 leading-none">Upgrade to Premium</span>
          </div>
          <p className="text-[11px] text-[#4b5563] leading-[1.5] mb-3">
            Unlock advanced analytics, AI insights, and more.
          </p>
          <button className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg btn-primary text-white text-[11px] font-semibold">
            Upgrade Now
            <ChevronRight size={11} />
          </button>
        </div>

        {/* User */}
        <div className="mx-0.5 flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-[#161616] transition-colors cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white text-[12px] font-bold shrink-0">
            AT
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-semibold text-[#e5e7eb] truncate leading-tight">Alex Trader</div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] shrink-0" />
              <span className="text-[10px] text-[#4b5563]">Pro Trader</span>
            </div>
          </div>
          <MoreHorizontal size={14} className="text-[#2a2a2a] group-hover:text-[#4b5563] transition-colors shrink-0" />
        </div>
      </div>
    </aside>
  );
}
