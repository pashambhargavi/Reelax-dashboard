import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { genreData } from '../../utils/data';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-card border border-border-light rounded-xl p-2.5 shadow-card text-xs">
        <p className="font-semibold" style={{ color: payload[0].payload.color }}>
          {payload[0].name}
        </p>
        <p className="text-text-muted">{payload[0].value}% of library</p>
      </div>
    );
  }
  return null;
};

export default function GenreChart() {
  return (
    <div className="bg-bg-card rounded-2xl p-5 card-shine h-full">
      <div className="mb-4">
        <h2 className="font-heading font-semibold text-white text-base">Genre Breakdown</h2>
        <p className="text-xs text-text-muted mt-0.5">Content library distribution</p>
      </div>

      <div className="h-40 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={genreData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {genreData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="font-heading font-bold text-xl text-white">6</span>
          <span className="text-xs text-text-muted">Genres</span>
        </div>
      </div>

      <div className="space-y-2 mt-3">
        {genreData.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
              <span className="text-xs text-text-secondary">{item.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1 w-16 bg-bg-hover rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${item.value}%`, background: item.color }}
                />
              </div>
              <span className="text-xs text-text-muted w-7 text-right">{item.value}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
