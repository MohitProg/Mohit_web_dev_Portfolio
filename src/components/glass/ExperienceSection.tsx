'use client';

import React from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { EMPLOYMENT_RECORDS } from '@/data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Section Header */}
      <div className="space-y-2 mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
          <Briefcase className="w-3.5 h-3.5" />
          <span>// 04. PRODUCTION WORK HISTORY</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Professional Experience
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl font-mono">
          Engineering enterprise platforms, real-time streaming modules, and high-engagement user interfaces.
        </p>
      </div>

      {/* Vertical Timeline Container */}
      <div className="relative border-l-2 border-cyan-500/30 dark:border-cyan-500/40 ml-4 sm:ml-8 space-y-8 sm:space-y-10 pl-6 sm:pl-10">
        {EMPLOYMENT_RECORDS.map((record) => (
          <div key={record.id} className="relative group">
            {/* Timeline Node Dot */}
            <div className="absolute -left-[31px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)] group-hover:scale-125 transition-transform" />

            {/* Glass Card for Job Record */}
            <div className="p-6 sm:p-8 rounded-3xl glass-card space-y-4">
              {/* Header: Role, Dates, Company */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-slate-200/60 dark:border-white/10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white m-0">
                      {record.role}
                    </h3>
                    {record.current && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                        ACTIVE ROLE
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-slate-600 dark:text-slate-400 flex-wrap">
                    <span className="font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      {record.company}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {record.location}
                    </span>
                    <span>•</span>
                    <span className="text-slate-500">{record.type}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-300 self-start sm:self-auto shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-cyan-500" />
                  <span>{record.period}</span>
                </div>
              </div>

              {/* Highlight Callout */}
              <div className="p-3 rounded-xl bg-cyan-500/5 dark:bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-800 dark:text-cyan-300 font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>Focus: {record.keyHighlight}</span>
              </div>

              {/* Responsibilities List */}
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {record.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Used Pills */}
              <div className="pt-3 border-t border-slate-200/60 dark:border-white/10 flex flex-wrap gap-1.5">
                {record.techUsed.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
