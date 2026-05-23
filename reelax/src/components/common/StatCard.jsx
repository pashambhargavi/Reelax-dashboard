import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const colorMap = {
  purple: {
    bg: 'bg-accent-purple-dim',
    text: 'text-accent-purple-light',
    glow: 'rgba(124,92,252,0.3)',
    icon: '#7C5CFC',
  },
  cyan: {
    bg: 'bg-cyan-950/40',
    text: 'text-accent-cyan',
    glow: 'rgba(92,240,252,0.2)',
    icon: '#5CF0FC',
  },
  pink: {
    bg: 'bg-pink-950/40',
    text: 'text-accent-pink',
    glow: 'rgba(252,92,156,0.2)',
    icon: '#FC5C9C',
  },
  green: {
    bg: 'bg-emerald-950/40',
    text: 'text-accent-green',
    glow: 'rgba(34,211,164,0.2)',
    icon: '#22D3A4',
  },
};

export default function StatCard({ title, value, change, changeType, period, color, icon: Icon }) {
  const isPositive = changeType === 'positive';
  const colors = colorMap[color] || colorMap.purple;

  return (
    <div
      className="stat-card group cursor-default"
      style={{
        background: `linear-gradient(135deg, #181B27 0%, #181B27 70%)`,
      }}
    >
      {/* Top glow accent */}
      <div
        className="absolute top-0 right-0 w-28 h-28 rounded-full opacity-10 blur-2xl pointer-events-none"
        style={{ background: colors.glow.replace('0.3', '1').replace('0.2', '1') }}
      />

      <div className="flex items-start justify-between mb-4 relative">
        <div>
          <p className="text-xs font-medium text-text-muted uppercase tracking-widest mb-1">{title}</p>
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-xl ${colors.bg} flex-shrink-0`}>
            <Icon size={18} style={{ color: colors.icon }} />
          </div>
        )}
      </div>

      <div className="relative">
        <h3 className="font-heading font-bold text-2xl md:text-3xl text-white tracking-tight mb-2">
          {value}
        </h3>
        <div className="flex items-center gap-1.5">
          <span className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
            isPositive
              ? 'bg-emerald-950/60 text-accent-green'
              : 'bg-rose-950/60 text-rose-400'
          }`}>
            {isPositive
              ? <TrendingUp size={11} />
              : <TrendingDown size={11} />
            }
            {isPositive ? '+' : '-'}{Math.abs(change)}%
          </span>
          <span className="text-xs text-text-muted">{period}</span>
        </div>
      </div>
    </div>
  );
}
