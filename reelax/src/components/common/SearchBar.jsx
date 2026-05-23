import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ placeholder = 'Search...', value, onChange, className = '' }) {
  const [focused, setFocused] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <Search
        size={15}
        className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 pointer-events-none ${
          focused ? 'text-accent-purple' : 'text-text-muted'
        }`}
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="input-base pl-9 pr-8"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
