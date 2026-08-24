'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ARCHITECTURE_PRINCIPLES } from '@/data/portfolioData';
import { SpotlightCard } from './ui/SpotlightCard';
import { Badge } from './ui/Badge';
import { Radio, Cpu, ShieldCheck, Sparkles, Terminal, ArrowRight } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Radio: <Radio className="w-5 h-5 text-cyan-400" />,
  Cpu: <Cpu className="w-5 h-5 text-blue-400" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-violet-400" />,
};

export const EngineeringApproach: React.FC = () => {
  return (
    <section id="architecture" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <Badge variant="violet" size="md" icon={<Terminal className="w-3.5 h-3.5" />}>
            System Design & Engineering
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4">
            How I Build Production Software
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mt-3">
            Architectural patterns and engineering standards I employ to build scalable, resilient, and enterprise-ready web applications.
          </p>
        </div>

        {/* 2x2 Grid of Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {ARCHITECTURE_PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
            >
              <SpotlightCard className="p-7 h-full bg-surface/80 border-surface-border flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-surface-light border border-white/5">
                      {ICON_MAP[principle.iconName]}
                    </div>
                    <span className="px-3 py-1 text-xs font-mono rounded-full bg-blue-500/10 text-cyan-300 border border-blue-500/20">
                      {principle.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5">
                    {principle.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {principle.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-surface-border flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <span>Production Standard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
