import React from 'react';

const variants = {
  trending: 'bg-accent-purple-dim text-accent-purple-light',
  new: 'bg-emerald-950/60 text-accent-green',
  active: 'bg-blue-950/60 text-blue-400',
  inactive: 'bg-slate-800/80 text-text-muted',
  cancel: 'bg-rose-950/60 text-rose-400',
  subscription: 'bg-accent-purple-dim text-accent-purple-light',
  view: 'bg-cyan-950/60 text-accent-cyan',
  review: 'bg-yellow-950/60 text-accent-yellow',
  download: 'bg-emerald-950/60 text-accent-green',
};

export default function Badge({ status, label }) {
  const cls = variants[status] || variants.active;
  const text = label || status;

  return (
    <span className={`badge ${cls} capitalize`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {text}
    </span>
  );
}
