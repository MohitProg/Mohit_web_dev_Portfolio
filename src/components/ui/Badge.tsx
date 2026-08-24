import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'cyan' | 'emerald' | 'violet' | 'amber' | 'neutral';
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  className = '',
  icon,
}) => {
  const variantStyles = {
    primary: 'bg-primary-500/10 text-primary-400 border-primary-500/20 hover:border-primary-500/40',
    cyan: 'bg-accent-cyan/10 text-cyan-300 border-cyan-500/20 hover:border-cyan-500/40',
    emerald: 'bg-accent-emerald/10 text-emerald-300 border-emerald-500/20 hover:border-emerald-500/40',
    violet: 'bg-accent-violet/10 text-violet-300 border-violet-500/20 hover:border-violet-500/40',
    amber: 'bg-accent-amber/10 text-amber-300 border-amber-500/20 hover:border-amber-500/40',
    neutral: 'bg-slate-800/60 text-slate-300 border-slate-700/60 hover:border-slate-600',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs font-medium',
    md: 'px-3 py-1 text-sm font-medium',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border transition-all duration-200 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
