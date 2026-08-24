'use client';

import React from 'react';
import { EXPERIENCES } from '@/data/portfolioData';
import { Building2, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-24 border-t border-border-subtle relative bg-bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-text-muted">03 //</span>
              <span className="font-mono text-xs uppercase tracking-widest text-accent-light">
                Career History
              </span>
            </div>
            <h2 className="editorial-title text-3xl sm:text-5xl text-text-primary">
              Work Experience
            </h2>
          </div>
          <span className="font-mono text-xs text-text-muted hidden sm:block">
            Engineering Roles & Impact
          </span>
        </div>

        {/* Distinctive Numbered Experience List */}
        <div className="space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.id}
              className="editorial-card p-6 sm:p-10 transition-all hover:border-border-medium"
            >
              {/* Top Row: Number, Company, Role, and Date */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-8 border-b border-border-subtle">
                {/* Index / Company (5 Cols) */}
                <div className="lg:col-span-5 flex items-start gap-4">
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-accent-light opacity-80 shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-badge text-accent-light border border-accent/20">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-text-secondary mt-0.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-text-muted" />
                      {exp.location}
                    </p>
                  </div>
                </div>

                {/* Role & Period (7 Cols) */}
                <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary">
                      {exp.role}
                    </h4>
                    <p className="text-xs font-mono text-text-muted mt-0.5">
                      {exp.type}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-text-primary px-3 py-1.5 rounded-full bg-white/[0.04] border border-border-medium shrink-0 self-start sm:self-auto">
                    {exp.period}
                  </span>
                </div>
              </div>

              {/* Bottom Row: Key Highlight, Bullet Points & Tech Stack */}
              <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Key Technical Impact (4 Cols) */}
                <div className="lg:col-span-4">
                  {exp.keyHighlight && (
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-border-subtle">
                      <span className="font-mono text-[11px] text-accent-light uppercase tracking-wider block mb-1">
                        Key Engineering Focus:
                      </span>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {exp.keyHighlight}
                      </p>
                    </div>
                  )}

                  <div className="mt-4">
                    <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider block mb-2">
                      Stack Used:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.techUsed.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-bg-primary text-text-secondary border border-border-subtle"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Detailed Responsibilities (8 Cols) */}
                <div className="lg:col-span-8 space-y-3">
                  <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider block">
                    Contributions & Execution:
                  </span>
                  {exp.description.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-accent-light shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
