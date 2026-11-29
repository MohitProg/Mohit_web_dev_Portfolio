'use client';

import React from 'react';
import {
  Compass,
  GraduationCap,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="About and Technical Explorations"
      className="py-20 sm:py-24 border-b border-[#D2CCBE] bg-[#EAE7DE]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#355C45]">
              // ABOUT & PHILOSOPHY
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#252A25]">
            Software engineering as continuous craft and problem-solving.
          </h2>
          <p className="text-sm sm:text-base text-[#62665E] leading-relaxed font-sans">
            Building reliable digital products requires curiosity, strong computer science
            fundamentals, and the discipline to understand how systems behave at scale.
          </p>
        </div>

        {/* Asymmetrical 2-Column Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column (7 cols): Narrative Bio & Formal Education */}
          <div className="lg:col-span-7 space-y-8 font-sans">
            {/* Bio Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-[#252A25] leading-relaxed">
              {PERSONAL_INFO.aboutBio.map((paragraph, index) => (
                <p key={index} className="text-[#62665E]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Core Working Principles */}
            <div className="space-y-4 pt-4 border-t border-[#D2CCBE]">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#355C45] block">
                Engineering Principles I Follow
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] space-y-1.5 shadow-xs">
                  <span className="font-mono text-[11px] font-bold text-[#355C45] block">
                    01. Practicality
                  </span>
                  <h4 className="text-xs font-bold text-[#252A25]">
                    Simple &amp; Maintainable
                  </h4>
                  <p className="text-[11px] text-[#62665E] leading-normal">
                    Favor clarity over unnecessary abstraction. Build robust primitives that solve actual problems.
                  </p>
                </div>

                <div className="p-4 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] space-y-1.5 shadow-xs">
                  <span className="font-mono text-[11px] font-bold text-[#355C45] block">
                    02. Deep Internals
                  </span>
                  <h4 className="text-xs font-bold text-[#252A25]">
                    Under the Hood
                  </h4>
                  <p className="text-[11px] text-[#62665E] leading-normal">
                    Understanding the JavaScript event loop, memory management, and database query planners.
                  </p>
                </div>

                <div className="p-4 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] space-y-1.5 shadow-xs">
                  <span className="font-mono text-[11px] font-bold text-[#355C45] block">
                    03. Rigor
                  </span>
                  <h4 className="text-xs font-bold text-[#252A25]">
                    Disciplined Craft
                  </h4>
                  <p className="text-[11px] text-[#62665E] leading-normal">
                    Strict TypeScript safety, clear commit messages, thorough error handling, and clean documentation.
                  </p>
                </div>
              </div>
            </div>

            {/* Formal Academic Background */}
            <div className="space-y-4 pt-4 border-t border-[#D2CCBE]">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#355C45]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#252A25]">
                  Academic Background &amp; Training
                </span>
              </div>

              <div className="space-y-3">
                {PERSONAL_INFO.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-md border border-[#D2CCBE] bg-[#F0EDE5] space-y-2 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#252A25]">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-xs text-[#355C45] font-medium px-2 py-0.5 rounded border border-[#D2CCBE] bg-[#EAE7DE]">
                        {edu.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#62665E]">
                      <span>{edu.institution}</span>
                      <span>·</span>
                      <span>{edu.status}</span>
                    </div>

                    <p className="text-xs text-[#62665E] leading-relaxed pt-1">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Currently Exploring Topics */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-lg border border-[#D2CCBE] bg-[#F0EDE5] space-y-5 shadow-xs">
              <div className="space-y-1 border-b border-[#D2CCBE] pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#355C45]" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#355C45]">
                    Continuous Learning
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#252A25]">
                  Currently Exploring &amp; Mastering
                </h3>
                <p className="text-xs text-[#62665E]">
                  Active technical subjects I study every week outside production tasks:
                </p>
              </div>

              <div className="space-y-3.5">
                {PERSONAL_INFO.currentlyExploring.map((topic, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-md border border-[#D2CCBE] bg-[#EAE7DE] space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#252A25]">
                        0{index + 1}. {topic.title}
                      </span>
                      <span className="font-mono text-[10px] text-[#355C45] bg-[#F0EDE5] px-1.5 py-0.5 rounded border border-[#D2CCBE]">
                        active
                      </span>
                    </div>
                    <p className="text-xs text-[#62665E] leading-relaxed">
                      {topic.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Learning Philosophy Quote */}
              <div className="pt-2 border-t border-[#D2CCBE] text-xs font-mono text-[#62665E] italic">
                &ldquo;Mastery comes from understanding fundamentals deeply, not chasing short-lived library churn.&rdquo;
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
