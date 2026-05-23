import React from 'react';
import { recentActivity } from '../../utils/data';
import { UserPlus, Play, Star, Download, UserMinus } from 'lucide-react';

const typeConfig = {
  subscription: { icon: UserPlus, color: 'text-accent-purple', bg: 'bg-accent-purple-dim' },
  view: { icon: Play, color: 'text-accent-cyan', bg: 'bg-cyan-950/40' },
  review: { icon: Star, color: 'text-accent-yellow', bg: 'bg-yellow-950/40' },
  download: { icon: Download, color: 'text-accent-green', bg: 'bg-emerald-950/40' },
  cancel: { icon: UserMinus, color: 'text-rose-400', bg: 'bg-rose-950/40' },
};

const avatarColors = ['from-purple-600 to-pink-500', 'from-cyan-500 to-blue-600', 'from-emerald-500 to-teal-600', 'from-orange-500 to-amber-600', 'from-rose-500 to-pink-600'];

export default function ActivityFeed() {
  return (
    <div className="bg-bg-card rounded-2xl p-5 card-shine h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-heading font-semibold text-white text-base">Recent Activity</h2>
          <p className="text-xs text-text-muted mt-0.5">Live user actions</p>
        </div>
        <button className="text-xs text-accent-purple hover:text-accent-purple-light transition-colors font-medium">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {recentActivity.map((item, idx) => {
          const cfg = typeConfig[item.type] || typeConfig.view;
          const Icon = cfg.icon;
          return (
            <div key={item.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-bg-hover/50 transition-colors cursor-default">
              {/* Avatar */}
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
                {item.avatar}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{item.user}</p>
                <p className="text-xs text-text-secondary truncate mt-0.5">{item.action}</p>
              </div>

              {/* Right: icon + time */}
              <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                <div className={`p-1.5 rounded-lg ${cfg.bg}`}>
                  <Icon size={12} className={cfg.color} />
                </div>
                <span className="text-xs text-text-muted whitespace-nowrap">{item.time}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live indicator */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border-default">
        <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
        <span className="text-xs text-text-muted">Live updates enabled</span>
      </div>
    </div>
  );
}
