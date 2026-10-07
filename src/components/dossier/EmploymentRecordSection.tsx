'use client';

import React from 'react';
import { EMPLOYMENT_RECORDS } from '@/data/portfolioData';
import { Building2, Calendar, MapPin, CheckCircle2, ShieldCheck, Tag } from 'lucide-react';

export const EmploymentRecordSection: React.FC = () => {
  return (
    <div id="experience" className="space-y-6">
      {/* Section Sub-Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-slate-900/10">
        <div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            DOCUMENT SECTION // 02
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            EMPLOYMENT & PRODUCTION RECORD
          </h2>
        </div>
        <div className="stamp-blue">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>VERIFIED SERVICE LOG</span>
        </div>
      </div>

      {/* Employment Records Stack */}
      <div className="space-y-5">
        {EMPLOYMENT_RECORDS.map((record) => (
          <div
            key={record.id}
            className="p-5 sm:p-6 rounded-xl bg-white border border-[#e2ddd3] shadow-xs hover:border-blue-300 transition-all relative overflow-hidden"
          >
            {/* Top Row: File Ref, Company, Role, Date */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                    {record.fileCode}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {record.role}
                  </h3>
                  {record.current && (
                    <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                      CURRENT ROLE
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-slate-600 flex-wrap">
                  <span className="font-bold text-blue-700 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-blue-600" />
                    {record.company}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {record.location}
                  </span>
                  <span>•</span>
                  <span className="text-slate-500 font-medium">{record.type}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto font-mono text-xs text-slate-700 bg-slate-50 px-3 py-1.5 rounded border border-slate-200 shrink-0">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>{record.period}</span>
              </div>
            </div>

            {/* Core Achievement Indicator */}
            <div className="mt-3.5 p-3 rounded-md bg-blue-50/70 border border-blue-200/70 flex items-start gap-2 text-xs">
              <span className="font-mono font-bold text-blue-800 shrink-0">CORE HIGHLIGHT:</span>
              <span className="text-slate-800 font-medium">{record.keyHighlight}</span>
            </div>

            {/* Responsibilities */}
            <div className="mt-4 space-y-2">
              <span className="font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase block">
                DELIVERABLES & ARCHITECTURAL CONTRIBUTIONS:
              </span>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {record.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Stack Tags */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold text-slate-400 mr-1 flex items-center gap-1">
                  <Tag className="w-3 h-3" /> STACK:
                </span>
                {record.techUsed.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded font-mono text-[10px] font-medium bg-slate-100 text-slate-800 border border-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <span className="font-mono text-[9px] text-emerald-700 font-bold uppercase tracking-wider">
                ✓ {record.verificationStamp}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
