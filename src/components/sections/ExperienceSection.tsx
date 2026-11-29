'use client';

import React from 'react';
import {
  Briefcase,
  Building2,
  MapPin,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { EXPERIENCE_RECORDS, TECHNICAL_CAPABILITIES } from '@/data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      aria-label="Professional Experience and Technical Capabilities"
      className="py-20 sm:py-24 border-b border-[#D2CCBE] bg-[#EAE7DE]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#355C45]">
              // PRODUCTION EXPERIENCE &amp; CAPABILITIES
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#252A25]">
            Hands-on experience delivering real-world software.
          </h2>
          <p className="text-sm sm:text-base text-[#62665E] leading-relaxed font-sans">
            A track record of shipping production code, collaborating on real-time systems, and
            mastering foundational full-stack technologies.
          </p>
        </div>

        {/* 2-Column Grid: Timeline on Left, Capabilities on Right */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column (7 cols): Experience Timeline */}
          <div className="lg:col-span-7 space-y-8 font-sans">
            <div className="flex items-center justify-between border-b border-[#D2CCBE] pb-3">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#355C45]" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#252A25]">
                  Production Employment History
                </h3>
              </div>
              <span className="font-mono text-xs text-[#62665E]">
                ~1.5 Years Total Industry Experience
              </span>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-px before:bg-[#D2CCBE]">
              {EXPERIENCE_RECORDS.map((exp) => (
                <div key={exp.id} className="relative pl-9 space-y-3">
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute left-2 top-1.5 w-3 h-3 rounded-full border-2 bg-[#EAE7DE] ${
                      exp.current
                        ? 'border-[#355C45] ring-4 ring-[#355C45]/15'
                        : 'border-[#D2CCBE]'
                    }`}
                  />

                  {/* Company & Role Header */}
                  <div className="p-5 rounded-lg border border-[#D2CCBE] bg-[#F0EDE5] space-y-3 shadow-xs">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold text-[#252A25]">
                            {exp.role}
                          </h4>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#355C45]/30 bg-[#EAE7DE] text-[10px] font-mono text-[#355C45]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#355C45] animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-[#355C45] font-semibold mt-0.5">
                          <Building2 className="w-3 h-3 text-[#355C45]" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="inline-block font-mono text-xs text-[#252A25] px-2.5 py-0.5 rounded border border-[#D2CCBE] bg-[#EAE7DE]">
                          {exp.period}
                        </span>
                        <div className="flex items-center justify-end gap-1 text-[11px] font-mono text-[#62665E] mt-1">
                          <MapPin className="w-3 h-3" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <div className="space-y-2 pt-2 border-t border-[#D2CCBE]/70">
                      {exp.responsibilities.map((resp, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#252A25] leading-relaxed"
                        >
                          <span className="text-[#355C45] font-mono text-xs font-bold mt-0.5 shrink-0">
                            ›
                          </span>
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Employed in this Role */}
                    <div className="pt-3 border-t border-[#D2CCBE]/70 flex flex-wrap gap-1.5">
                      {exp.techUsed.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded border border-[#D2CCBE] bg-[#EAE7DE] font-mono text-[11px] text-[#62665E]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Technical Capabilities Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between border-b border-[#D2CCBE] pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#355C45]" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#252A25]">
                  Technical Capabilities
                </h3>
              </div>
              <span className="font-mono text-xs text-[#62665E]">
                Verified Skills
              </span>
            </div>

            <div className="space-y-4">
              {TECHNICAL_CAPABILITIES.map((group) => (
                <div
                  key={group.category}
                  className="p-4 rounded-lg border border-[#D2CCBE] bg-[#F0EDE5] space-y-2.5 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#355C45] uppercase tracking-wider">
                      // {group.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#62665E]">
                      {group.skills.length} competencies
                    </span>
                  </div>

                  <p className="text-xs text-[#62665E] font-sans leading-relaxed">
                    {group.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded border border-[#D2CCBE] bg-[#EAE7DE] font-mono text-xs text-[#252A25]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Note on Authenticity */}
            <div className="p-4 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] text-xs font-mono text-[#62665E] flex items-start gap-2.5 shadow-xs">
              <Sparkles className="w-4 h-4 text-[#A65F43] shrink-0 mt-0.5" />
              <span>
                Every skill and tool listed reflects active usage in production or dedicated practical projects. No inflated proficiency percentages.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
