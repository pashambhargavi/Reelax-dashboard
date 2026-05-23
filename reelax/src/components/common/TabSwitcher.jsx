import React from 'react';

export default function TabSwitcher({ tabs, activeTab, onTabChange }) {
  return (
    <div className="flex items-center bg-bg-hover rounded-xl p-1 gap-0.5">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap
              ${isActive
                ? 'bg-accent-purple text-white shadow-glow-sm'
                : 'text-text-secondary hover:text-text-primary'
              }
            `}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
