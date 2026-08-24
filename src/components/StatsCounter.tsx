'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '@/data/portfolioData';
import { Briefcase, TrendingUp, Layers, ShieldCheck } from 'lucide-react';
import { SpotlightCard } from './ui/SpotlightCard';

const ICON_MAP: Record<string, React.ReactNode> = {
  Briefcase: <Briefcase className="w-5 h-5 text-blue-400" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-emerald-400" />,
  Layers: <Layers className="w-5 h-5 text-cyan-400" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-violet-400" />,
};

export const StatsCounter: React.FC = () => {
  return (
    <section className="py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
            >
              <SpotlightCard className="p-5 h-full flex items-center gap-4 bg-surface/60 hover:bg-surface/80 border-surface-border">
                <div className="p-3 rounded-xl bg-surface-light border border-white/5 shrink-0">
                  {ICON_MAP[stat.iconName]}
                </div>
                <div>
                  <div className="text-2xl font-bold tracking-tight text-white flex items-baseline gap-1">
                    <span>{stat.value}</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-200 mt-0.5">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                    {stat.subtext}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
