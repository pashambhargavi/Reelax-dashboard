import React, { useState } from 'react';
import { Search, Bell, Menu, X, Plus, ChevronDown } from 'lucide-react';

export default function Header({ onMenuToggle, isSidebarOpen, pageTitle }) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  return (
    <header className="sticky top-0 z-30 bg-bg-primary/80 backdrop-blur-md border-b border-border-default px-4 md:px-6 py-3.5">
      <div className="flex items-center justify-between gap-4">
        {/* Left: hamburger + title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-xl hover:bg-bg-hover text-text-secondary hover:text-white transition-all"
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="hidden sm:block">
            <h1 className="font-heading font-semibold text-lg text-white capitalize">{pageTitle}</h1>
            <p className="text-xs text-text-muted">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Center: search */}
        <div className={`flex-1 max-w-xs lg:max-w-sm relative hidden md:block transition-all duration-200`}>
          <Search
            size={15}
            className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${searchFocused ? 'text-accent-purple' : 'text-text-muted'}`}
          />
          <input
            type="text"
            placeholder="Search movies, series..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="input-base pl-9"
          />
          {searchVal && (
            <button
              onClick={() => setSearchVal('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">
          {/* Notification bell */}
          <button className="relative p-2.5 rounded-xl hover:bg-bg-hover text-text-secondary hover:text-white transition-all">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-pink rounded-full ring-1 ring-bg-primary" />
          </button>

          {/* Add content button */}
          <button className="btn-primary flex items-center gap-1.5">
            <Plus size={15} />
            <span className="hidden sm:inline">Add Content</span>
          </button>

          {/* Avatar */}
          <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-bg-hover transition-all group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center text-white font-bold text-xs">
              AD
            </div>
            <ChevronDown size={14} className="text-text-muted group-hover:text-white transition-colors hidden sm:block" />
          </button>
        </div>
      </div>
    </header>
  );
}
