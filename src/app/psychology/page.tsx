"use client"

import { useState, useEffect, useRef } from 'react';
import {
  ComposedChart,
  Area,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Brain,
  LayoutDashboard,
  TrendingUp,
  Target,
  AlertTriangle,
  ChevronRight,
  Info,
  Lightbulb,
  AlertCircle,
  ChevronDown,
  Settings,
  BookOpen,
  BarChart2,
  Activity,
  MessageSquare,
  Calendar,
  Smile,
  Bell,
} from 'lucide-react';

import  Sidebar  from '@/components/sidebar';

const moodData = [
  { date: 'May 12', mood: 35, pnl: -800 },
  { date: 'May 17', mood: 85, pnl: 1500 },
  { date: 'May 22', mood: 90, pnl: 2800 },
  { date: 'May 27', mood: 45, pnl: -2500 },
  { date: 'Jun 01', mood: 70, pnl: 800 },
  { date: 'Jun 06', mood: 80, pnl: 1800 },
  { date: 'Jun 12', mood: 75, pnl: 900 },
];

const moodBreakdown = [
  { name: 'Very Positive', value: 18, days: 9,  color: '#10b981' },
  { name: 'Positive',      value: 35, days: 16, color: '#f97316' },
  { name: 'Neutral',       value: 22, days: 10, color: '#6b7280' },
  { name: 'Negative',      value: 17, days: 8,  color: '#f87171' },
  { name: 'Very Negative', value: 8,  days: 4,  color: '#dc2626' },
];

const stressRows = [
  { label: 'Market Open\n(9AM–11AM)',  values: [62, 71, 58, 74, 67] },
  { label: 'Mid Session\n(11AM–2PM)', values: [68, 83, 72, 79, 75] },
  { label: 'Afternoon\n(2PM–5PM)',    values: [73, 88, 85, 90, 82] },
  { label: 'After Hours\n(5PM–8PM)',  values: [55, 63, 59, 61, 57] },
];

const topStats = [
  { label: 'Trading Days',  value: '47',       color: 'text-white',     icon: Calendar      },
  { label: 'Win Rate',      value: '62.7%',    color: 'text-white',     icon: Target        },
  { label: 'Profit Factor', value: '1.89',     color: 'text-white',     icon: TrendingUp    },
  { label: 'Total PnL',     value: '+$18,742', color: 'text-green-400', icon: BarChart2     },
  { label: 'Best Day',      value: '+$2,104',  color: 'text-green-400', icon: TrendingUp    },
  { label: 'Max Drawdown',  value: '-$3,207',  color: 'text-red-400',   icon: AlertTriangle },
];

function getHeatColor(v: number): string {
  if (v < 60) return '#c2410c';
  if (v < 70) return '#ea580c';
  if (v < 80) return '#f97316';
  if (v < 85) return '#fb923c';
  return '#b91c1c';
}

function OrangeDot(props: { cx?: number; cy?: number }) {
  const { cx = 0, cy = 0 } = props;
  return (
    <g style={{ filter: 'drop-shadow(0 0 5px rgba(194,65,12,0.95))' }}>
      <circle cx={cx} cy={cy} r={7} fill="rgba(194,65,12,0.2)" />
      <circle cx={cx} cy={cy} r={4} fill="#c2410c" />
    </g>
  );
}

function YellowDot(props: { cx?: number; cy?: number }) {
  const { cx = 0, cy = 0 } = props;
  return (
    <g style={{ filter: 'drop-shadow(0 0 5px rgba(251,191,36,0.95))' }}>
      <circle cx={cx} cy={cy} r={7} fill="rgba(251,191,36,0.2)" />
      <circle cx={cx} cy={cy} r={4} fill="#fbbf24" />
    </g>
  );
}

function LegendDot({ color, glowColor, label }: { color: string; glowColor: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <svg width="28" height="12" style={{ overflow: 'visible' }}>
        <line
          x1="0" y1="6" x2="28" y2="6"
          stroke={color}
          strokeWidth="2.5"
          style={{ filter: `drop-shadow(0 0 3px ${glowColor})` }}
        />
        <circle
          cx="14" cy="6" r="3.5"
          fill={color}
          style={{ filter: `drop-shadow(0 0 4px ${glowColor})` }}
        />
      </svg>
      <span className="text-xs text-gray-400">{label}</span>
    </div>
  );
}

/* ── Count-up hook: animates a number from 0 to target on mount ── */
function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    let frame: number;
    const step = (timestamp: number) => {
      if (startRef.current === null) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

export default function App() {
  const [timeframe, setTimeframe] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily');

  const revengeScore = useCountUp(87, 1200);
  const disciplineScore = useCountUp(78, 1200);

  return (
    <div
      className="flex h-screen w-screen text-gray-100 overflow-hidden"
      style={{ background: '#000000', fontFamily: "'Inter', sans-serif" }}
    >
      {/* Pulse glow keyframes: fast/urgent for high risk (red), slow/calm for good scores (green) */}
      <style>{`
        @keyframes pulse-glow-fast {
          0%, 100% {
            filter: drop-shadow(0 0 6px rgba(239,68,68,0.55));
            opacity: 0.85;
          }
          50% {
            filter: drop-shadow(0 0 22px rgba(239,68,68,1));
            opacity: 1;
          }
        }
        @keyframes pulse-glow-slow {
          0%, 100% {
            filter: drop-shadow(0 0 6px rgba(34,197,94,0.4));
            opacity: 0.9;
          }
          50% {
            filter: drop-shadow(0 0 16px rgba(34,197,94,0.85));
            opacity: 1;
          }
        }
        @keyframes ring-breathe-fast {
          0%, 100% { box-shadow: 0 0 24px rgba(220,38,38,0.4), inset 0 0 14px rgba(220,38,38,0.12); }
          50% { box-shadow: 0 0 40px rgba(220,38,38,0.75), inset 0 0 20px rgba(220,38,38,0.22); }
        }
        @keyframes ring-breathe-slow {
          0%, 100% { box-shadow: 0 0 10px rgba(34,197,94,0.25); }
          50% { box-shadow: 0 0 22px rgba(34,197,94,0.5); }
        }
        .pulse-fast { animation: pulse-glow-fast 1.4s ease-in-out infinite; }
        .pulse-slow { animation: pulse-glow-slow 3s ease-in-out infinite; }
        .ring-breathe-fast { animation: ring-breathe-fast 1.4s ease-in-out infinite; }
        .ring-breathe-slow { animation: ring-breathe-slow 3s ease-in-out infinite; }
      `}</style>

      {/* Global SVG glow filter defs */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
        <defs>
          <filter id="orange-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur1" />
            <feGaussianBlur in="SourceAlpha" stdDeviation="12" result="blur2" />
            <feFlood floodColor="#c2410c" floodOpacity="0.8" result="color1" />
            <feFlood floodColor="#c2410c" floodOpacity="0.4" result="color2" />
            <feComposite in="color1" in2="blur1" operator="in" result="coloredBlur1" />
            <feComposite in="color2" in2="blur2" operator="in" result="coloredBlur2" />
            <feMerge>
              <feMergeNode in="coloredBlur2" />
              <feMergeNode in="coloredBlur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="yellow-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur1" />
            <feGaussianBlur in="SourceAlpha" stdDeviation="12" result="blur2" />
            <feFlood floodColor="#fbbf24" floodOpacity="0.8" result="color1" />
            <feFlood floodColor="#fbbf24" floodOpacity="0.4" result="color2" />
            <feComposite in="color1" in2="blur1" operator="in" result="coloredBlur1" />
            <feComposite in="color2" in2="blur2" operator="in" result="coloredBlur2" />
            <feMerge>
              <feMergeNode in="coloredBlur2" />
              <feMergeNode in="coloredBlur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <Sidebar />

      {/* MAIN (scrolls as one unit — top bar scrolls away like Dashboard) */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden ml-[232px]" style={{ width: 'calc(100% - 232px)' }}>

        {/* TOP STATS BAR */}
        <header className="flex items-center justify-between px-6 py-4 bg-black border-b border-border">
          {/* Left: Stats */}
          <div className="flex items-center gap-0 flex-1 min-w-0">
            {topStats.map((s, i) => (
              <div key={i} className="flex items-center">
                <div className="flex items-center gap-2.5 px-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <s.icon size={13} className="text-muted-foreground" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-semibold text-muted-foreground leading-none mb-0.5 tracking-wide">{s.label}</span>
                    <span className={`text-sm font-extrabold leading-none tracking-tight ${s.color}`}>{s.value}</span>
                  </div>
                </div>
                {i < topStats.length - 1 && (
                  <div className="w-px h-8 bg-border shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Right: Dashboard-style controls */}
          <div className="flex items-center gap-3 flex-shrink-0 ml-4">
            {/* Date Range */}
            <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-[13px] text-foreground hover:bg-accent transition-colors">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>May 12 – Jun 12, 2024</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground ml-1" />
            </button>

            {/* Notifications */}
            <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card hover:bg-accent transition-colors">
              <Bell className="h-[18px] w-[18px] text-muted-foreground" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange" />
            </button>

            {/* User */}
            <button className="flex items-center gap-2.5 rounded-xl px-1.5 py-1 hover:bg-accent transition-colors">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-teal-400 via-cyan-500 to-blue-500 flex items-center justify-center">
                <span className="text-xs font-semibold text-white">AM</span>
              </div>
              <div className="text-left">
                <p className="text-[13px] font-medium text-foreground leading-tight">Alex Morgan</p>
                <p className="text-[11px] text-muted-foreground">Elite Trader</p>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <div>
          <div className="flex gap-4 p-4" style={{ minHeight: '100%' }}>

            {/* LEFT COLUMN */}
            <div className="flex-1 flex flex-col min-w-0 gap-4">

              {/* MERGED CARD: MOOD VS PERFORMANCE + MOOD BREAKDOWN */}
              <div
                className="rounded-2xl border border-[#1f2937] transition-colors hover:border-[#f97316]/50 overflow-hidden"
                style={{ background: '#0D1117' }}
              >
                {/* MOOD VS PERFORMANCE SECTION */}
                <div className="p-5 pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-extrabold text-white tracking-wide">MOOD VS PERFORMANCE</h2>
                      <Info size={14} className="text-gray-600 cursor-help" />
                    </div>
                    <div className="flex">
                      {(['Daily', 'Weekly', 'Monthly'] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTimeframe(t)}
                          className={`px-3 py-1 text-xs font-semibold rounded transition-all ${
                            timeframe === t
                              ? 'text-orange-400 border border-orange-500/50'
                              : 'text-gray-500 hover:text-gray-300'
                          }`}
                          style={timeframe === t ? { background: 'rgba(249,115,22,0.1)' } : {}}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-5 mb-3">
                    <LegendDot color="#c2410c" label="Mood Score" glowColor="#c2410c" />
                    <LegendDot color="#fbbf24" label="Performance (PnL)" glowColor="#fbbf24" />
                    <div className="flex items-center gap-2">
                      <span
                        style={{ width: 24, height: 2, borderTop: '2px dashed #4b5563', display: 'inline-block', verticalAlign: 'middle' }}
                      />
                      <span className="text-xs text-gray-400">Breakeven</span>
                    </div>
                  </div>

                  <ResponsiveContainer width="100%" height={230}>
                    <ComposedChart data={moodData} margin={{ top: 6, right: 8, left: -4, bottom: 4 }}>
                      <defs>
                        <linearGradient id="orangeGlowGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%"   stopColor="#c2410c" stopOpacity={0.45} />
                          <stop offset="60%"  stopColor="#c2410c" stopOpacity={0.08} />
                          <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="yellowGlowGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%"   stopColor="#fbbf24" stopOpacity={0.35} />
                          <stop offset="60%"  stopColor="#fbbf24" stopOpacity={0.06} />
                          <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                      <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 500 }} axisLine={false} tickLine={false} dy={6} />
                      <YAxis yAxisId="left" domain={[0, 100]} tick={{ fill: '#c2410c', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} width={34} tickCount={6} />
                      <YAxis yAxisId="right" orientation="right" domain={[-3000, 3000]} tick={{ fill: '#fbbf24', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} width={52} tickCount={6} tickFormatter={(v) => `$${v / 1000}K`} />
                      <Tooltip
                        contentStyle={{ background: '#161b22', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
                        itemStyle={{ color: '#e5e7eb' }}
                        cursor={{ stroke: '#374151', strokeWidth: 1 }}
                      />
                      <Line yAxisId="right" dataKey={() => 0} stroke="#4b5563" strokeDasharray="5 5" strokeWidth={1.5} dot={false} isAnimationActive={false} legendType="none" />
                      <Area yAxisId="left" type="monotone" dataKey="mood" stroke="none" fill="url(#orangeGlowGrad)" fillOpacity={1} dot={false} activeDot={false} isAnimationActive={false} legendType="none" baseValue={0} />
                      <Area yAxisId="right" type="monotone" dataKey="pnl" stroke="none" fill="url(#yellowGlowGrad)" fillOpacity={1} dot={false} activeDot={false} isAnimationActive={false} legendType="none" baseValue={-3000} />
                      <Line yAxisId="left" type="monotone" dataKey="mood" stroke="#c2410c" strokeWidth={4} style={{ filter: 'url(#orange-glow)' }} dot={<OrangeDot />} activeDot={{ r: 8, fill: '#c2410c' }} name="Mood Score" />
                      <Line yAxisId="right" type="monotone" dataKey="pnl" stroke="#fbbf24" strokeWidth={4} style={{ filter: 'url(#yellow-glow)' }} dot={<YellowDot />} activeDot={{ r: 8, fill: '#fbbf24' }} name="Performance (PnL)" />
                    </ComposedChart>
                  </ResponsiveContainer>

                  <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-800">
                    {[
                      { icon: Smile,     label: 'Average Mood',                  main: '68',      sub: '/100',   subGreen: false, iconBg: 'rgba(249,115,22,0.12)', iconBorder: 'rgba(249,115,22,0.25)' },
                      { icon: Target,    label: 'Mood-Performance Correlation',   main: '0.71',    sub: 'Strong', subGreen: true,  iconBg: 'rgba(34,197,94,0.12)',  iconBorder: 'rgba(34,197,94,0.25)'  },
                      { icon: TrendingUp,label: 'Best Performance',               main: '60 – 80', sub: 'Mood range', subGreen: false, iconBg: 'rgba(59,130,246,0.12)', iconBorder: 'rgba(59,130,246,0.25)' },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300"
                        style={{
                          background: 'linear-gradient(135deg, rgba(22,27,34,0.95), rgba(13,17,23,0.8))',
                          border: '1px solid rgba(255,255,255,0.06)',
                          boxShadow: '0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.borderColor = 'rgba(249,115,22,0.3)';
                          e.currentTarget.style.boxShadow = '0 6px 32px rgba(249,115,22,0.12), inset 0 1px 0 rgba(255,255,255,0.06)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                          e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)';
                        }}
                      >
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            background: item.iconBg,
                            border: `1px solid ${item.iconBorder}`,
                            boxShadow: `0 0 20px ${item.iconBorder.replace('0.25', '0.1')}`,
                          }}
                        >
                          <item.icon size={20} className="text-orange-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold text-gray-500 tracking-wider leading-tight mb-1 uppercase">{item.label}</p>
                          <p className="text-lg font-extrabold text-white leading-none tracking-tight">
                            {item.main}
                            {item.sub && (
                              <span className={`text-sm font-semibold ml-1.5 ${item.subGreen ? 'text-green-400' : 'text-gray-400'}`}>
                                {item.sub}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* DIVIDER */}
                <div className="mx-5 border-t border-gray-800" />

                {/* MOOD BREAKDOWN SECTION */}
                <div className="p-5 pt-5">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-sm font-extrabold text-white tracking-wide">MOOD BREAKDOWN</h2>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-gray-700 bg-[#161b22]">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span className="text-[9px] font-semibold text-gray-400 tracking-wider">LAST 30 DAYS</span>
                    </div>
                  </div>

                  <div className="flex flex-col lg:flex-row items-stretch gap-5">
                    <div className="grid grid-cols-5 gap-6 flex-1 min-w-0">
                      {moodBreakdown.map((mood, i) => (
                        <div key={i} className="flex flex-col items-center min-w-0 px-2 group">
                          <div className="relative" style={{ width: 120, height: 120 }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={[{ value: mood.value }, { value: 100 - mood.value }]}
                                  cx="50%" cy="50%"
                                  innerRadius={34} outerRadius={54}
                                  startAngle={90} endAngle={450}
                                  dataKey="value" strokeWidth={0}
                                >
                                  <Cell fill={mood.color} style={{ filter: `drop-shadow(0 0 16px ${mood.color}cc)` }} />
                                  <Cell fill="#1f2937" />
                                </Pie>
                              </PieChart>
                            </ResponsiveContainer>
                          </div>
                          <p className="text-base font-extrabold mt-3" style={{ color: mood.color }}>{mood.value}%</p>
                          <p className="text-[12px] font-semibold text-gray-400">{mood.days} Days</p>
                          <p className="text-[11px] text-gray-500 text-center leading-tight mt-0.5">{mood.name}</p>
                        </div>
                      ))}
                    </div>

                    <div
                      className="flex-shrink-0 w-full lg:w-[200px] rounded-xl border border-orange-500/20 p-4 hover:border-orange-500/40 transition-all"
                      style={{ background: 'linear-gradient(135deg, rgba(194,65,12,0.08) 0%, rgba(251,146,60,0.04) 100%)' }}
                    >
                      <div className="flex items-center gap-2.5 mb-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(194,65,12,0.15)' }}>
                          <Brain size={16} className="text-orange-400" />
                        </div>
                        <span className="text-[10px] font-extrabold text-white tracking-wider">INSIGHT</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        Your performance significantly improves when your mood is positive. Focus on maintaining{' '}
                        <span className="text-orange-400 font-semibold">emotional balance</span>.
                      </p>
                      <div className="mt-3 pt-3 border-t border-orange-500/10 flex items-center gap-2">
                        <span className="text-[9px] text-orange-400 font-semibold">AI-GENERATED</span>
                        <span className="w-1 h-1 rounded-full bg-orange-400/50" />
                        <span className="text-[9px] text-gray-500">Based on 47 days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* TRADING DISCIPLINE SCORE */}
              <div
                className="rounded-2xl border border-[#1f2937] p-5 transition-colors hover:border-[#f97316]/50"
                style={{ background: '#0D1117' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(34,197,94,0.1)' }}>
                      <Target size={14} className="text-green-400" />
                    </div>
                    <h2 className="text-sm font-extrabold text-white tracking-wide">TRADING DISCIPLINE</h2>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-gray-700 bg-[#161b22]">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-[9px] font-semibold text-gray-400 tracking-wider">LAST 30 DAYS</span>
                  </div>
                </div>

                <div className="flex items-center gap-5 mb-5">
                  <div className="relative flex-shrink-0 pulse-slow" style={{ width: 96, height: 96 }}>
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 96 96">
                      <circle cx="48" cy="48" r="42" fill="none" stroke="#1f2937" strokeWidth="6" />
                      <circle
                        cx="48" cy="48" r="42"
                        fill="none" stroke="#22c55e"
                        strokeWidth="6" strokeLinecap="round"
                        strokeDasharray={`${(78 / 100) * 264} 264`}
                        strokeDashoffset="0"
                        transform="rotate(-90 48 48)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-black leading-none text-green-400" style={{ fontSize: 28, textShadow: '0 0 16px rgba(34,197,94,0.5)' }}>{disciplineScore}</span>
                      <span className="text-[8px] font-bold text-green-400/60 tracking-widest">/100</span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 space-y-2">
                    {[
                      { label: 'Journal Entries',   value: '41/47',   bar: 87, color: '#22c55e' },
                      { label: 'Pre-Trade Checklist', value: '38/47',   bar: 81, color: '#f97316' },
                      { label: 'Post-Trade Review',   value: '33/47',   bar: 70, color: '#f59e0b' },
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-medium text-gray-400">{item.label}</span>
                          <span className="text-[10px] font-bold" style={{ color: item.color }}>{item.value}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#1f2937] overflow-hidden">
                          <div className="h-full rounded-full transition-all" style={{ width: `${item.bar}%`, background: `linear-gradient(90deg, ${item.color}, ${item.color}cc)` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-xl p-3.5 flex items-center gap-3"
                  style={{ background: 'linear-gradient(90deg, rgba(34,197,94,0.06), rgba(34,197,94,0.02))', border: '1px solid rgba(34,197,94,0.12)' }}
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(34,197,94,0.1)' }}>
                    <Lightbulb size={13} className="text-green-400" />
                  </div>
                  <p className="text-[10px] text-gray-400 leading-snug flex-1">
                    <span className="font-bold text-green-400">Insight:</span> Your discipline score improves by <span className="text-green-400 font-semibold">23%</span> when you complete your pre-trade checklist.
                  </p>
                  <button
                    className="flex-shrink-0 rounded-lg px-3 py-1.5 text-[9px] font-bold text-white tracking-wider transition-all hover:brightness-110"
                    style={{ background: 'linear-gradient(90deg,#22c55e,#16a34a)' }}
                  >
                    IMPROVE
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-4 flex-shrink-0" style={{ width: 308 }}>



              {/* REVENGE TRADING DETECTION */}
              <div
                className="rounded-xl p-5 hover:border-red-800/60 transition-colors flex flex-col"
                style={{ background: '#0D1117', border: '1.5px solid rgba(153,27,27,0.5)' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(220,38,38,0.15)' }}>
                      <AlertTriangle size={18} className="text-red-400" />
                    </div>
                    <div>
                      <h2 className="text-sm font-extrabold text-white tracking-wide leading-tight">REVENGE TRADING</h2>
                      <p className="text-[8px] text-red-400/80 font-semibold tracking-widest">DETECTION SYSTEM</p>
                    </div>
                  </div>
                  <span
                    className="px-3 py-1 rounded-md text-[10px] font-extrabold text-red-300 flex-shrink-0"
                    style={{ background: 'rgba(220,38,38,0.2)', border: '1px solid rgba(220,38,38,0.4)' }}
                  >
                    ● HIGH RISK
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="relative flex-shrink-0" style={{ width: 80, height: 80 }}>
                    {/* Rotating glow ring */}
                    <svg className="revenge-ring pulse-fast absolute inset-0 w-full h-full" viewBox="0 0 80 80" fill="none">
                      <circle
                        cx="40" cy="40" r="36"
                        stroke="url(#red-glow-gradient)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="56 170"
                      />
                      <defs>
                        <linearGradient id="red-glow-gradient" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%"   stopColor="#ef4444" stopOpacity="0" />
                          <stop offset="30%"  stopColor="#ef4444" stopOpacity="0.9" />
                          <stop offset="50%"  stopColor="#f97316" stopOpacity="1" />
                          <stop offset="70%"  stopColor="#ef4444" stopOpacity="0.9" />
                          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                    {/* Outer glow circle */}
                    <div
                      className="absolute inset-0 rounded-full ring-breathe-fast"
                      style={{ border: '2px solid rgba(220,38,38,0.5)' }}
                    />
                    {/* Inner circle with score */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-black leading-none text-red-500" style={{ fontSize: 28, textShadow: '0 0 20px rgba(239,68,68,0.6)' }}>{revengeScore}%</span>
                      <span className="text-[7px] font-bold text-red-400/70 tracking-wider -mt-0.5">SCORE</span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-red-400 leading-tight mb-1">High Probability Detected</p>
                    <p className="text-xs text-gray-400 leading-snug">
                      Strong patterns of revenge trading detected in your recent behavior. Take protective measures immediately.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  {[
                    { icon: AlertCircle,   title: 'Consecutive Losses',     detail: 'in last 4 trades',      color: '#ef4444' },
                    { icon: TrendingUp,    title: 'Position Size ↑',         detail: 'after losses',          color: '#f97316' },
                    { icon: Activity,      title: 'Emotional Stress',         detail: 'Frustration',          color: '#f59e0b' },
                    { icon: AlertTriangle, title: 'Risk Level',              detail: 'Very High',             color: '#dc2626' },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="rounded-lg px-3 py-2.5"
                      style={{ background: 'rgba(127,29,29,0.12)', border: '1px solid rgba(127,29,29,0.25)' }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(220,38,38,0.15)' }}>
                          <item.icon size={15} style={{ color: item.color }} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white leading-tight">{item.title}</p>
                          <p className="text-[10px] text-gray-400 leading-tight mt-0.5">{item.detail}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="rounded-lg px-4 py-2.5 flex items-center gap-3"
                  style={{ background: 'linear-gradient(90deg, rgba(220,38,38,0.08), rgba(249,115,22,0.05))', border: '1px solid rgba(220,38,38,0.15)' }}
                >
                  <Lightbulb size={14} className="text-orange-400 flex-shrink-0" />
                  <p className="text-[11px] text-gray-400 leading-snug flex-1">
                    <span className="font-bold text-orange-400">AI:</span> Step away from charts. Reset your mindset. Protect your capital.
                  </p>
                  <button
                    className="flex-shrink-0 rounded-md px-3 py-1.5 text-[10px] font-bold text-white tracking-wider flex items-center gap-1.5 transition-all hover:brightness-110"
                    style={{ background: 'linear-gradient(90deg,#f97316,#ea580c)' }}
                  >
                    DETAILS <ChevronRight size={12} />
                  </button>
                </div>
              </div>

              {/* STRESS IMPACT HEATMAP */}
              <div
                className="rounded-xl border border-gray-800 p-5 hover:border-gray-700 transition-colors flex flex-col"
                style={{ background: '#0D1117' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.1)' }}>
                      <Activity size={14} className="text-orange-400" />
                    </div>
                    <h2 className="text-sm font-extrabold text-white tracking-wide">STRESS HEATMAP</h2>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-gray-700 bg-[#161b22]">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-[9px] font-semibold text-gray-400 tracking-wider">LAST 30 DAYS</span>
                  </div>
                </div>

                <div className="flex gap-1.5 mb-2 ml-[100px]">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => (
                    <div key={d} className="flex-1 text-center text-[11px] font-bold text-gray-400 tracking-wide">{d}</div>
                  ))}
                </div>

                <div className="space-y-2 mb-5">
                  {stressRows.map((row, ri) => (
                    <div key={ri} className="flex items-center gap-1.5">
                      <div className="w-[100px] flex-shrink-0 pr-2">
                        {row.label.split('\n').map((line, li) => (
                          <p key={li} className={`leading-tight ${li === 0 ? 'text-xs font-semibold text-gray-300' : 'text-[10px] text-gray-500'}`}>
                            {line}
                          </p>
                        ))}
                      </div>
                      {row.values.map((v, ci) => (
                        <div
                          key={ci}
                          className="flex-1 h-10 rounded-lg flex items-center justify-center text-sm font-extrabold text-white transition-all hover:opacity-80 cursor-default shadow-sm"
                          style={{
                            backgroundColor: getHeatColor(v),
                            boxShadow: `0 0 12px ${getHeatColor(v)}40`,
                          }}
                        >
                          {v}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-medium text-gray-500 flex-shrink-0">Low</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: '#1f2937' }}>
                    <div className="h-full w-full rounded-full" style={{ background: 'linear-gradient(90deg,#c2410c,#ea580c,#f97316,#fb923c,#b91c1c)' }} />
                  </div>
                  <span className="text-[10px] font-medium text-gray-500 flex-shrink-0">High</span>
                </div>

                <div
                  className="flex items-start gap-3 rounded-xl p-4 border border-orange-500/15 transition-all"
                  style={{ background: 'linear-gradient(135deg, rgba(194,65,12,0.06) 0%, rgba(251,146,60,0.03) 100%)' }}
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(194,65,12,0.12)' }}>
                    <Lightbulb size={14} className="text-orange-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-orange-300 mb-0.5">Peak Stress Window</p>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      Your stress levels peak during mid-to-late sessions. Consider shorter trading windows for better performance.
                    </p>
                  </div>
                </div>
              </div>

            </div>
            {/* END RIGHT COLUMN */}

          </div>
        </div>
        {/* END CONTENT */}

      </div>
      {/* END MAIN */}

    </div>
  );
}