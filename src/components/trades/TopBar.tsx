"use client";

import { BarChart2, CircleDot, TrendingUp, Activity, Calendar, ChevronDown } from 'lucide-react';

const stats = [
  { label: 'Total Trades', value: '128', icon: BarChart2, iconColor: '#f97316', valueColor: '#ffffff' },
  { label: 'Win Rate', value: '62.5%', icon: CircleDot, iconColor: '#22c55e', valueColor: '#22c55e' },
  { label: 'Total P&L', value: '+$7,892.45', icon: TrendingUp, iconColor: '#22c55e', valueColor: '#22c55e' },
  { label: 'Expectancy', value: '$61.66', icon: Activity, iconColor: '#60a5fa', valueColor: '#ffffff' },
];

export default function TopBar() {
  return (
    <header style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 16px',
      borderBottom: '1px solid #1f2937',
      background: '#000000',
      flexShrink: 0,
    }}>
      {/* Stat cards — now take full remaining space */}
      <div style={{ display: 'flex', gap: 10, flex: 1, minWidth: 0, flexWrap: 'wrap' }}>
        {stats.map(({ label, value, icon: Icon, iconColor, valueColor }) => (
          <div
            key={label}
            style={{
              flex: '1 1 120px', minWidth: 0,
              background: '#0D1117',
              border: '1px solid #1f2937',
              borderRadius: 16,
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontSize: 10, fontWeight: 700, letterSpacing: '0.07em',
                color: '#9ca3af', marginBottom: 5,
                textTransform: 'uppercase', whiteSpace: 'nowrap',
              }}>
                {label}
              </div>
              <div style={{
                fontSize: 20, fontWeight: 800,
                color: valueColor === '#22c55e' ? '#22c55e' : valueColor,
                letterSpacing: '-0.3px', whiteSpace: 'nowrap',
              }}>
                {value}
              </div>
            </div>
            <div className="hidden sm:flex" style={{
              width: 40, height: 40, borderRadius: 12, flexShrink: 0, marginLeft: 12,
              background: `linear-gradient(135deg, ${iconColor}18, ${iconColor}08)`,
              border: `1px solid ${iconColor}25`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={18} style={{ color: iconColor }} />
            </div>
          </div>
        ))}
      </div>

      {/* Only date picker remains */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '7px 12px', borderRadius: 9,
          background: '#0D1117', border: '1px solid #1f2937',
          fontSize: 11, fontWeight: 500, color: '#9ca3af',
          cursor: 'pointer', whiteSpace: 'nowrap',
        }}>
          <Calendar size={12} color="#6b7280" />
          <span>May 24 - May 31</span>
          <ChevronDown size={10} color="#6b7280" />
        </div>
      </div>
    </header>
  );
}
