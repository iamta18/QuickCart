import React from 'react';

export const Badge = ({ children, variant = 'slate', className = '' }) => {
  const variantStyles = {
    emerald: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    amber: 'bg-amber-100 text-amber-800 border-amber-200',
    rose: 'bg-rose-100 text-rose-800 border-rose-200',
    blue: 'bg-blue-100 text-blue-800 border-blue-200',
    slate: 'bg-slate-100 text-slate-800 border-slate-200',
    dark: 'bg-slate-900 text-slate-100 border-slate-800'
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-all ${
        variantStyles[variant] || variantStyles.slate
      } ${className}`}
    >
      {children}
    </span>
  );
};
