"use client"

import { useState, useEffect, useRef } from 'react';
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Brain,
  TrendingUp,
  Target,
  AlertTriangle,
  Info,
  Lightbulb,
  AlertCircle,
  ChevronDown,
  BarChart2,
  Activity,
  Calendar,
  Smile,
  Bell,
} from 'lucide-react';

import Sidebar from '@/components/sidebar';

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
  { name: 'Very Positive', value: 18, days: 9, color: '#10b981' },
  { name: 'Positive', value: 35, days: 16, color: '#f97316' },
  { name: 'Neutral', value: 22, days: 10, color: '#6b7280' },
  { name: 'Negative', value: 17, days: 8, color: '#f87171' },
  { name: 'Very Negative', value: 8, days: 4, color: '#dc2626' },
];

const stressRows = [
  { label: 'Market Open\n(9AM–11AM)', values: [62, 71, 58, 74, 67] },
  { label: 'Mid Session\n(11AM–2PM)', values: [68, 83, 72, 79, 75] },
  { label: 'Afternoon\n(2PM–5PM)', values: [73, 88, 85, 90, 82] },
  { label: 'After Hours\n(5PM–8PM)', values: [55, 63, 59, 61, 57] },
];

const topStats = [
  { label: 'Trading Days',  value: '47',        color: 'text-white',      icon: Calendar,      accent: '#f97316' },
  { label: 'Win Rate',      value: '62.7%',     color: 'text-white',      icon: Target,        accent: '#22c55e' },
  { label: 'Profit Factor', value: '1.89',      color: 'text-white',      icon: TrendingUp,     accent: '#3b82f6' },
  { label: 'Total PnL',     value: '+$18,742',  color: 'text-green-400',  icon: BarChart2,     accent: '#22c55e' },
  { label: 'Max Drawdown',  value: '-$3,207',   color: 'text-red-400',    icon: AlertTriangle, accent: '#ef4444' },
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

/* ── Premium SVG Donut Chart Component ── */
function MoodDonut({ value, color, size = 80 }: { value: number; color: string; size?: number }) {
  const circumference = 2 * Math.PI * 32; // r=32
  const offset = circumference - (value / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start: number | null = null;
    const duration = 1000;
    const from = circumference;
    const to = offset;

    function step(timestamp: number) {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedOffset(from + (to - from) * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [isVisible, circumference, offset]);

  return (
    <div ref={ref} className="relative" style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox="0 0 72 72">
        {/* Background ring */}
        <circle cx="36" cy="36" r="32" fill="none" stroke="#1f2937" strokeWidth="5" />
        {/* Progress ring */}
        <circle
          cx="36" cy="36" r="32"
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset}
          style={{
            filter: `drop-shadow(0 0 8px ${color}66)`,
            transition: 'stroke-dashoffset 0.1s ease-out',
          }}
        />
        {/* Inner glow dot at the end */}
        <circle
          cx="36" cy="4" r="3"
          fill={color}
          opacity={0.6}
          style={{ filter: `blur(3px)` }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="text-xs sm:text-sm font-black leading-none tracking-tight"
          style={{ color, textShadow: `0 0 12px ${color}44` }}
        >
          {value}%
        </span>
      </div>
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
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .pulse-fast { animation: pulse-glow-fast 1.4s ease-in-out infinite; }
        .pulse-slow { animation: pulse-glow-slow 3s ease-in-out infinite; }
        .ring-breathe-fast { animation: ring-breathe-fast 1.4s ease-in-out infinite; }
        .ring-breathe-slow { animation: ring-breathe-slow 3s ease-in-out infinite; }
        .float-anim { animation: float 3s ease-in-out infinite; }
        .shimmer-bg {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent);
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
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

        {/* ── PREMIUM TOP STATS BAR ── */}
        <header
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{
            background: 'linear-gradient(180deg, #0a0a0a 0%, #000000 100%)',
            borderColor: '#1a1a1a',
          }}
        >
          {/* Left: Premium Stats */}
          <div className="flex items-center gap-0 flex-1 min-w-0">
            {topStats.map((s, i) => (
              <div key={i} className="flex items-center flex-1 min-w-0">
                <div className="flex items-center gap-3 px-4 py-2 transition-all duration-200 hover:scale-[1.02] flex-1">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${s.accent}12`,
                      border: `1px solid ${s.accent}22`,
                    }}
                  >
                    <s.icon size={13} style={{ color: s.accent }} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] font-semibold text-gray-500 leading-none mb-0.5 tracking-wide uppercase truncate">{s.label}</span>
                    <span className={`text-sm font-extrabold leading-none tracking-tight ${s.color}`}>{s.value}</span>
                  </div>
                </div>
                {i < topStats.length - 1 && (
                  <div className="w-px h-8 bg-[#1a1a1a] flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-3 flex-shrink-0 ml-4">
            {/* Notifications */}
            <button
              className="relative flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200"
              style={{
                background: 'rgba(22,27,34,0.6)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(249,115,22,0.3)'; e.currentTarget.style.background = 'rgba(249,115,22,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(22,27,34,0.6)'; }}
            >
              <Bell className="h-[18px] w-[18px] text-muted-foreground" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange" />
            </button>

            {/* User */}
            <button
              className="flex items-center gap-2.5 rounded-xl px-1.5 py-1 transition-all duration-200"
              style={{
                background: 'rgba(22,27,34,0.6)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(249,115,22,0.3)'; e.currentTarget.style.background = 'rgba(249,115,22,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(22,27,34,0.6)'; }}
            >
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
                          className={`px-3 py-1 text-xs font-semibold rounded transition-all ${timeframe === t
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
                          <stop offset="0%" stopColor="#c2410c" stopOpacity={0.45} />
                          <stop offset="60%" stopColor="#c2410c" stopOpacity={0.08} />
                          <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="yellowGlowGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.35} />
                          <stop offset="60%" stopColor="#fbbf24" stopOpacity={0.06} />
                          <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                        </linearGradient>
                      </defs>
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

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-800">
                    {[
                      { icon: Smile, label: 'Average Mood', main: '68', sub: '/100', subGreen: false, iconBg: 'rgba(249,115,22,0.12)', iconBorder: 'rgba(249,115,22,0.25)' },
                      { icon: Target, label: 'Mood-Performance Correlation', main: '0.71', sub: 'Strong', subGreen: true, iconBg: 'rgba(34,197,94,0.12)', iconBorder: 'rgba(34,197,94,0.25)' },
                      { icon: TrendingUp, label: 'Best Performance', main: '60 – 80', sub: 'Mood range', subGreen: false, iconBg: 'rgba(59,130,246,0.12)', iconBorder: 'rgba(59,130,246,0.25)' },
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

                {/* ============================================================ */}
                {/* MOOD BREAKDOWN — PREMIUM REDESIGN */}
                {/* ============================================================ */}
                <div className="p-5 pt-5">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.1)' }}>
                        <Smile size={14} className="text-orange-400" />
                      </div>
                      <h2 className="text-sm font-extrabold text-white tracking-wide uppercase">MOOD BREAKDOWN</h2>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-gray-700 bg-[#161b22]">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span className="text-[9px] font-semibold text-gray-400 tracking-wider uppercase">LAST 30 DAYS</span>
                    </div>
                  </div>

                  <div className="flex flex-col xl:flex-row items-stretch gap-6">
                    {/* ── MOOD DONUTS — Premium responsive grid ── */}
                    <div className="flex-1">
                      <div className="grid grid-cols-5 gap-3 sm:gap-4 md:gap-5">
                        {moodBreakdown.map((mood, i) => (
                          <div
                            key={i}
                            className="group flex flex-col items-center gap-2.5 rounded-xl p-3 sm:p-4 transition-all duration-300 hover:scale-[1.03]"
                            style={{
                              background: 'linear-gradient(180deg, rgba(22,27,34,0.6) 0%, rgba(13,17,23,0.3) 100%)',
                              border: '1px solid rgba(255,255,255,0.04)',
                            }}
                            onMouseEnter={e => {
                              e.currentTarget.style.borderColor = `${mood.color}33`;
                              e.currentTarget.style.boxShadow = `0 8px 32px ${mood.color}15, inset 0 1px 0 ${mood.color}11`;
                            }}
                            onMouseLeave={e => {
                              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)';
                              e.currentTarget.style.boxShadow = 'none';
                            }}
                          >
                            {/* Donut */}
                            <MoodDonut value={mood.value} color={mood.color} size={72} />

                            {/* Days badge */}
                            <div
                              className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                              style={{ background: `${mood.color}15`, border: `1px solid ${mood.color}22` }}
                            >
                              <span className="text-[10px] font-black leading-none" style={{ color: mood.color }}>{mood.days}</span>
                              <span className="text-[7px] font-bold text-gray-500 uppercase tracking-wider">days</span>
                            </div>

                            {/* Label */}
                            <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center leading-tight">
                              {mood.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* ── INSIGHT BOX — Premium glassmorphism ── */}
                    <div
                      className="flex-shrink-0 w-full xl:w-[240px] rounded-xl p-5 transition-all duration-300 hover:border-orange-500/40 relative overflow-hidden group"
                      style={{
                        background: 'linear-gradient(135deg, rgba(194,65,12,0.12) 0%, rgba(251,146,60,0.04) 100%)',
                        border: '1px solid rgba(194,65,12,0.2)',
                      }}
                    >
                      {/* Shimmer overlay */}
                      <div className="absolute inset-0 shimmer-bg opacity-30 pointer-events-none" />

                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center"
                            style={{ background: 'rgba(194,65,12,0.2)', border: '1px solid rgba(194,65,12,0.3)' }}
                          >
                            <Brain size={18} className="text-orange-400" />
                          </div>
                          <div>
                            <span className="text-[10px] font-black text-white tracking-widest uppercase">AI Insight</span>
                            <p className="text-[8px] text-orange-400/70 font-semibold tracking-widest uppercase">Behavioral Analysis</p>
                          </div>
                        </div>

                        <p className="text-xs text-gray-300 leading-relaxed font-medium">
                          Your performance significantly improves when your mood is positive. Focus on maintaining{' '}
                          <span className="text-orange-400 font-bold">emotional balance</span>.
                        </p>

                        <div className="mt-4 pt-4 border-t border-orange-500/10 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            <span className="text-[8px] text-orange-400 font-black uppercase tracking-widest">AI-GENERATED</span>
                          </div>
                          <span className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">47 Days Data</span>
                        </div>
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
                    <h2 className="text-sm font-extrabold text-white tracking-wide uppercase">TRADING DISCIPLINE</h2>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-gray-700 bg-[#161b22]">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-[9px] font-semibold text-gray-400 tracking-wider uppercase">LAST 30 DAYS</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-8 mb-5">
                  <div className="relative flex-shrink-0 pulse-slow" style={{ width: 96, height: 96 }}>
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 96 96">
                      <circle cx="48" cy="48" r="42" fill="none" stroke="#1f2937" strokeWidth="6" />
                      <circle
                        cx="48" cy="48" r="42"
                        fill="none" stroke="#22c55e"
                        strokeWidth="6"
                        strokeDasharray={`${(disciplineScore / 100) * 264} 264`}
                        strokeDashoffset="0"
                        transform="rotate(-90 48 48)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-black leading-none text-green-400" style={{ fontSize: 28, textShadow: '0 0 16px rgba(34,197,94,0.5)' }}>{disciplineScore}</span>
                      <span className="text-[8px] font-bold text-green-400/60 tracking-widest">/100</span>
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    {[
                      { label: 'Journal Entries', value: '41/47', bar: 87, color: '#22c55e' },
                      { label: 'Pre-Trade Checklist', value: '38/47', bar: 81, color: '#f97316' },
                      { label: 'Post-Trade Review', value: '33/47', bar: 70, color: '#f59e0b' },
                    ].map((item, i) => (
                      <div key={i}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">{item.label}</span>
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
                  className="rounded-xl p-4 flex items-center gap-4"
                  style={{ background: 'linear-gradient(90deg, rgba(34,197,94,0.08), rgba(34,197,94,0.03))', border: '1px solid rgba(34,197,94,0.15)' }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(34,197,94,0.15)' }}>
                    <Lightbulb size={16} className="text-green-400" />
                  </div>
                  <p className="text-[11px] text-gray-400 leading-relaxed flex-1 font-medium">
                    <span className="font-black text-green-400 uppercase tracking-widest mr-1">Insight:</span> Your discipline score improves by <span className="text-green-400 font-bold">23%</span> when you complete your pre-trade checklist.
                  </p>
                  <button
                    className="flex-shrink-0 rounded-lg px-4 py-2 text-[10px] font-black text-white tracking-widest uppercase transition-all hover:brightness-110 shadow-lg"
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
                      <h2 className="text-sm font-extrabold text-white tracking-wide leading-tight uppercase">REVENGE TRADING</h2>
                      <p className="text-[8px] text-red-400/80 font-semibold tracking-widest uppercase">DETECTION SYSTEM</p>
                    </div>
                  </div>
                  <span
                    className="px-3 py-1 rounded-md text-[10px] font-extrabold text-red-300 flex-shrink-0 uppercase"
                    style={{ background: 'rgba(220,38,38,0.2)', border: '1px solid rgba(220,38,38,0.4)' }}
                  >
                    ● HIGH RISK
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="relative flex-shrink-0" style={{ width: 80, height: 80 }}>
                    <svg className="revenge-ring pulse-fast absolute inset-0 w-full h-full" viewBox="0 0 80 80" fill="none">
                      <circle cx="40" cy="40" r="36" stroke="url(#red-glow-gradient)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="56 170" />
                      <defs>
                        <linearGradient id="red-glow-gradient" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
                          <stop offset="50%" stopColor="#f97316" stopOpacity="1" />
                          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 rounded-full ring-breathe-fast" style={{ border: '2px solid rgba(220,38,38,0.5)' }} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-black leading-none text-red-500" style={{ fontSize: 28, textShadow: '0 0 20px rgba(239,68,68,0.6)' }}>{revengeScore}%</span>
                      <span className="text-[7px] font-bold text-red-400/70 tracking-wider uppercase">SCORE</span>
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
                    { icon: AlertCircle, title: 'Loss Streak', detail: 'in last 4 trades', color: '#ef4444' },
                    { icon: TrendingUp, title: 'Position Size ↑', detail: 'after losses', color: '#f97316' },
                    { icon: Activity, title: 'Emotional Stress', detail: 'Frustration', color: '#f59e0b' },
                    { icon: AlertTriangle, title: 'Risk Level', detail: 'Very High', color: '#dc2626' },
                  ].map((item, i) => (
                    <div key={i} className="rounded-lg px-3 py-2.5" style={{ background: 'rgba(127,29,29,0.12)', border: '1px solid rgba(127,29,29,0.25)' }}>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(220,38,38,0.15)' }}>
                          <item.icon size={15} style={{ color: item.color }} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white leading-tight uppercase tracking-tighter">{item.title}</p>
                          <p className="text-[10px] text-gray-400 leading-tight mt-0.5">{item.detail}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-lg px-4 py-2.5 flex items-center gap-3" style={{ background: 'linear-gradient(90deg, rgba(220,38,38,0.08), rgba(249,115,22,0.05))', border: '1px solid rgba(220,38,38,0.15)' }}>
                  <Lightbulb size={14} className="text-orange-400 flex-shrink-0" />
                  <p className="text-[11px] text-gray-400 leading-snug flex-1 font-medium">
                    <span className="font-black text-orange-400 uppercase tracking-widest mr-1">AI:</span> Step away from charts. Reset your mindset. Protect your capital.
                  </p>
                  <button className="flex-shrink-0 rounded-md px-3 py-1.5 text-[10px] font-black text-white tracking-widest uppercase transition-all hover:brightness-110 shadow-lg" style={{ background: 'linear-gradient(90deg,#f97316,#ea580c)' }}>
                    DETAILS
                  </button>
                </div>
              </div>

              {/* STRESS IMPACT HEATMAP */}
              <div className="rounded-xl border border-gray-800 p-5 hover:border-gray-700 transition-colors flex flex-col" style={{ background: '#0D1117' }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(249,115,22,0.1)' }}>
                      <Activity size={14} className="text-orange-400" />
                    </div>
                    <h2 className="text-sm font-extrabold text-white tracking-wide uppercase">STRESS HEATMAP</h2>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-gray-700 bg-[#161b22]">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-[9px] font-semibold text-gray-400 tracking-wider uppercase">LAST 30 DAYS</span>
                  </div>
                </div>

                <div className="flex gap-1.5 mb-2 ml-[100px]">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => (
                    <div key={d} className="flex-1 text-center text-[11px] font-bold text-gray-400 tracking-widest uppercase">{d}</div>
                  ))}
                </div>

                <div className="space-y-2 mb-5">
                  {stressRows.map((row, ri) => (
                    <div key={ri} className="flex items-center gap-1.5">
                      <div className="w-[100px] flex-shrink-0 pr-2">
                        {row.label.split('\n').map((line, li) => (
                          <p key={li} className={`leading-tight ${li === 0 ? 'text-xs font-black text-gray-300 uppercase tracking-tighter' : 'text-[10px] text-gray-500 font-bold'}`}>
                            {line}
                          </p>
                        ))}
                      </div>
                      {row.values.map((v, ci) => (
                        <div key={ci} className="flex-1 h-10 rounded-lg flex items-center justify-center text-sm font-black text-white transition-all hover:opacity-80 cursor-default shadow-sm" style={{ backgroundColor: getHeatColor(v), boxShadow: `0 0 12px ${getHeatColor(v)}40` }}>
                          {v}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Low</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: '#1f2937' }}>
                    <div className="h-full w-full rounded-full" style={{ background: 'linear-gradient(90deg,#c2410c,#ea580c,#f97316,#fb923c,#b91c1c)' }} />
                  </div>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">High</span>
                </div>

                <div className="flex items-start gap-4 rounded-xl p-4 border border-orange-500/15 transition-all" style={{ background: 'linear-gradient(135deg, rgba(194,65,12,0.1) 0%, rgba(251,146,60,0.05) 100%)' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(194,65,12,0.2)' }}>
                    <Lightbulb size={16} className="text-orange-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-black text-orange-300 mb-1 uppercase tracking-widest">Peak Stress Window</p>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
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