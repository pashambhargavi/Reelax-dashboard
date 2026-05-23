import React from 'react';
import { Construction } from 'lucide-react';

export default function PlaceholderPage({ title }) {
  return (
    <div className="flex flex-col items-center justify-center h-96 gap-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-accent-purple-dim flex items-center justify-center">
        <Construction size={28} className="text-accent-purple" />
      </div>
      <div>
        <h2 className="font-heading font-semibold text-xl text-white">{title}</h2>
        <p className="text-text-muted text-sm mt-1">This page is coming soon.</p>
      </div>
      <div className="flex gap-2 mt-2">
        <div className="w-2 h-2 bg-accent-purple rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 bg-accent-pink rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 bg-accent-cyan rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}
