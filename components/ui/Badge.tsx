// components/ui/Badge.tsx
import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  color?: 'blue' | 'green' | 'red' | 'gray';
}

export function Badge({ children, color = 'gray' }: BadgeProps) {
  // Updated colors for Dark Mode (translucent backgrounds)
  const colors = {
    blue:  'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    green: 'bg-green-500/10 text-green-400 border border-green-500/20',
    red:   'bg-red-500/10 text-red-400 border border-red-500/20',
    gray:  'bg-slate-700 text-slate-300 border border-slate-600',
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors[color]}`}>
      {children}
    </span>
  );
}