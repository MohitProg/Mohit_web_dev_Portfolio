"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Code2, Cpu, GraduationCap, Layers } from "lucide-react";
import { ABOUT_TIMELINE, PERSONAL_INFO } from "@/data/portfolioData";

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(ABOUT_TIMELINE[0].id);

  const activeMilestone =
    ABOUT_TIMELINE.find((item) => item.id === activeId) || ABOUT_TIMELINE[0];

  return (
    <section
      id="about"
      aria-label="About Mohit Sharma"
      className="min-h-full bg-canvas-alt text-ink py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-edge pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand block">
              02 · About &amp; Story
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.1]">
              More Than Just Writing Code.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              I&apos;m a self-taught developer from India drawn to how systems fit together—from
              thoughtful React interfaces to backend APIs, AI integrations, and scalable data flows.
            </p>
          </div>
        </div>

        {/* Interactive Journey Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Timeline Selector Rail */}
          <div className="lg:col-span-5 space-y-3" data-no-swipe="true">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block mb-2">
              Journey Timeline · Select Phase
            </span>
            {ABOUT_TIMELINE.map((step) => {
              const isSelected = step.id === activeId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveId(step.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors ${
                    isSelected
                      ? "bg-brand text-surface border-brand shadow-xs"
                      : "bg-surface text-ink border-edge hover:border-brand"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        isSelected ? "text-sandgold" : "text-brand"
                      }`}
                    >
                      {step.phase}
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? "text-surface/80" : "text-ink-muted"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold">{step.title}</p>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Detail Stage */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-8 rounded-xl border border-edge bg-surface space-y-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge pb-4">
                  <span className="font-mono text-xs font-bold text-brand uppercase tracking-wider">
                    {activeMilestone.phase}
                  </span>
                  <span className="font-mono text-xs text-clay font-medium">
                    {activeMilestone.label}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-bold tracking-tight text-ink">
                    {activeMilestone.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {activeMilestone.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {activeMilestone.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded border border-edge bg-canvas font-mono text-xs text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Core Interests Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-edge bg-surface space-y-1.5">
                <Cpu className="w-4 h-4 text-brand" />
                <h4 className="text-xs font-bold text-ink">Applied AI</h4>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Integrating Gemini API workflows cleanly inside full-stack web products.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-edge bg-surface space-y-1.5">
                <Layers className="w-4 h-4 text-clay" />
                <h4 className="text-xs font-bold text-ink">Backend &amp; Scale</h4>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Designing APIs, relational/document schemas, Redis caches, and background queues.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-edge bg-surface space-y-1.5">
                <Code2 className="w-4 h-4 text-brand" />
                <h4 className="text-xs font-bold text-ink">Continuous Learning</h4>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Strengthening DSA fundamentals, system design, and building in public.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Education & Coursework Strip */}
        <div className="pt-8 border-t border-edge space-y-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Education &amp; Training
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PERSONAL_INFO.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-edge bg-surface space-y-2 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-ink">{edu.degree}</h4>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-edge bg-canvas text-brand font-medium shrink-0">
                    {edu.period}
                  </span>
                </div>
                <p className="font-mono text-xs text-ink-muted">{edu.institution}</p>
                <p className="text-xs text-ink-muted leading-relaxed flex items-start gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-clay shrink-0 mt-0.5" />
                  <span>{edu.details}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
