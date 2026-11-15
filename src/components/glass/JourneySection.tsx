'use client';

import React from 'react';
import {
  Compass,
  Award,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { DEVELOPER_JOURNEY } from '@/data/portfolioData';

export const JourneySection: React.FC = () => {
  return (
    <section id="journey" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
          <Compass className="w-3.5 h-3.5" />
          <span>// 05. CAREER TRAJECTORY</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Developer Journey
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl font-mono">
          Milestones across formal software training, computer applications degree, and production engineering.
        </p>
      </div>

      {/* Grid of Progression Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DEVELOPER_JOURNEY.map((step) => {
          let StepIcon = Sparkles;
          if (step.iconName === 'Award') StepIcon = Award;
          if (step.iconName === 'GraduationCap') StepIcon = GraduationCap;
          if (step.iconName === 'Briefcase') StepIcon = Briefcase;

          return (
            <div
              key={step.id}
              className="p-6 rounded-3xl glass-card flex flex-col justify-between space-y-4 group hover:border-cyan-500/50 transition-colors"
            >
              <div className="space-y-3">
                {/* Phase Badge & Timeline */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-500">
                    {step.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                    {step.timeline}
                  </span>
                </div>

                {/* Title & Icon */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl gradient-electric flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                    <StepIcon className="w-4 h-4 stroke-[2.2]" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white m-0">
                    {step.title}
                  </h3>
                </div>

                {/* Key Focus Narrative */}
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed m-0">
                  {step.keyFocus}
                </p>
              </div>

              {/* Skills Acquired & Status Badge */}
              <div className="pt-4 border-t border-slate-200/60 dark:border-white/10 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {step.skillsAcquired.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] font-mono font-bold text-slate-500">
                  <span>Status:</span>
                  <span className="text-cyan-600 dark:text-cyan-400">{step.statusBadge}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
