import React from 'react';
import {
  LayoutDashboard, Film, Tv, Users, BarChart3,
  Upload, Settings, Zap, ChevronRight, LogOut,
} from 'lucide-react';
import { navItems } from '../../utils/data';

const iconMap = {
  LayoutDashboard, Film, Tv, Users, BarChart3, Upload, Settings,
};

export default function Sidebar({ activeNav, setActiveNav, isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-50 flex flex-col
          w-64 bg-bg-secondary border-r border-border-default
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-border-default">
          <div className="w-9 h-9 rounded-xl bg-accent-purple flex items-center justify-center shadow-glow-sm">
            <Zap className="w-5 h-5 text-white" fill="white" />
          </div>
          <div>
            <span className="font-heading font-bold text-lg text-white tracking-wide">Reelax</span>
            <p className="text-xs text-text-muted leading-none mt-0.5">Media Platform</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto hide-scrollbar">
          <p className="text-xs font-medium text-text-dim uppercase tracking-widest px-3 mb-3">Menu</p>
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = activeNav === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => { setActiveNav(item.id); onClose(); }}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                      transition-all duration-200 group
                      ${isActive
                        ? 'bg-accent-purple-dim text-accent-purple-light border-l-2 border-accent-purple pl-[10px]'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                      }
                    `}
                  >
                    <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-accent-purple' : 'text-text-muted group-hover:text-text-secondary'}`} size={18} />
                    <span className="font-sans">{item.label}</span>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-accent-purple opacity-60" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 pt-4 border-t border-border-default">
            <p className="text-xs font-medium text-text-dim uppercase tracking-widest px-3 mb-3">Support</p>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all duration-200">
              <Settings size={18} className="text-text-muted" />
              <span>Help Center</span>
            </button>
          </div>
        </nav>

        {/* User profile */}
        <div className="p-4 border-t border-border-default">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-bg-hover transition-colors cursor-pointer group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">Admin User</p>
              <p className="text-xs text-text-muted truncate">admin@reelax.io</p>
            </div>
            <LogOut size={15} className="text-text-dim group-hover:text-accent-pink transition-colors flex-shrink-0" />
          </div>
        </div>
      </aside>
    </>
  );
}
