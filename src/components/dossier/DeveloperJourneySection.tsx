'use client';

import React from 'react';
import { DEVELOPER_JOURNEY } from '@/data/portfolioData';
import {
  GraduationCap,
  Code2,
  Building2,
  Briefcase,
  Sparkles,
  CheckCircle2,
  Compass,
  ArrowDown,
  Tag,
} from 'lucide-react';

const JOURNEY_ICONS: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5 text-blue-700" />,
  Code2: <Code2 className="w-5 h-5 text-indigo-700" />,
  Building2: <Building2 className="w-5 h-5 text-emerald-700" />,
  Briefcase: <Briefcase className="w-5 h-5 text-purple-700" />,
  Sparkles: <Sparkles className="w-5 h-5 text-amber-700" />,
};

export const DeveloperJourneySection: React.FC = () => {
  return (
    <div id="journey" className="space-y-6">
      {/* Section Sub-Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-slate-900/10">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            DOCUMENT SECTION // 06
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            ENGINEERING TRAJECTORY & DEVELOPMENT JOURNEY
          </h2>
        </div>
        <div className="stamp-blue">
          <Compass className="w-3.5 h-3.5" />
          <span>PROGRESSION LOG</span>
        </div>
      </div>

      {/* Visual Timeline Path */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-blue-300">
        {DEVELOPER_JOURNEY.map((milestone, idx) => (
          <div key={milestone.id} className="relative group">
            {/* Step Node Marker */}
            <div className="absolute -left-6 sm:-left-8 top-3 w-6 h-6 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center shadow-xs z-10 group-hover:bg-blue-600 transition-colors">
              <span className="w-2 h-2 rounded-full bg-blue-600 group-hover:bg-white" />
            </div>

            {/* Milestone Card */}
            <div className="p-5 sm:p-6 rounded-xl bg-white border border-[#e2ddd3] shadow-xs hover:border-blue-300 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-100 border border-slate-200 shrink-0">
                    {JOURNEY_ICONS[milestone.iconName]}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold text-blue-700 tracking-wider">
                      {milestone.code} • {milestone.timeline}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {milestone.title}
                    </h3>
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded font-mono text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200 self-start sm:self-auto">
                  {milestone.statusBadge}
                </span>
              </div>

              {/* Focus Details */}
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-3">
                {milestone.keyFocus}
              </p>

              {/* Skills Acquired */}
              <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold text-slate-400 mr-1 flex items-center gap-1">
                  <Tag className="w-3 h-3" /> CAPABILITIES:
                </span>
                {milestone.skillsAcquired.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded font-mono text-[10px] bg-slate-100 text-slate-700 border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
