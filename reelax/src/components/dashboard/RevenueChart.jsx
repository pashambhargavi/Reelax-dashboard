import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { revenueData } from '../../utils/data';
import TabSwitcher from '../common/TabSwitcher';

const tabs = [
  { id: '7d', label: '7D' },
  { id: '1m', label: '1M' },
  { id: '6m', label: '6M' },
  { id: '1y', label: '1Y' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-card border border-border-light rounded-xl p-3 shadow-card text-sm">
        <p className="text-text-muted mb-2 font-medium">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} style={{ color: entry.color }} className="font-semibold">
            {entry.name === 'revenue'
              ? `$${(entry.value / 1000).toFixed(0)}K`
              : entry.value.toLocaleString()
            }
            <span className="text-text-muted font-normal ml-1 text-xs capitalize">{entry.name}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function RevenueChart() {
  const [activeTab, setActiveTab] = useState('6m');

  return (
    <div className="bg-bg-card rounded-2xl p-5 card-shine">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="font-heading font-semibold text-white text-base">Revenue Overview</h2>
          <p className="text-xs text-text-muted mt-0.5">Platform earnings & subscriber growth</p>
        </div>
        <TabSwitcher tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      <div className="h-56 md:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7C5CFC" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7C5CFC" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorSubs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22D3A4" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#22D3A4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E2235" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: '#5A6180', fontSize: 12, fontFamily: 'DM Sans' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#5A6180', fontSize: 11, fontFamily: 'DM Sans' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#2A2D3E', strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#7C5CFC"
              strokeWidth={2}
              fill="url(#colorRevenue)"
              dot={false}
              activeDot={{ r: 5, fill: '#7C5CFC', strokeWidth: 2, stroke: '#181B27' }}
            />
            <Area
              type="monotone"
              dataKey="subscriptions"
              stroke="#22D3A4"
              strokeWidth={2}
              fill="url(#colorSubs)"
              dot={false}
              activeDot={{ r: 5, fill: '#22D3A4', strokeWidth: 2, stroke: '#181B27' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border-default">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-0.5 bg-accent-purple rounded-full" />
          <span className="text-xs text-text-muted">Revenue</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-0.5 bg-accent-green rounded-full" />
          <span className="text-xs text-text-muted">Subscriptions</span>
        </div>
      </div>
    </div>
  );
}
