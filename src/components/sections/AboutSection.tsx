"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Code2, Cpu, GraduationCap, Layers } from "lucide-react";
import { ABOUT_TIMELINE, PERSONAL_INFO } from "@/data/portfolioData";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const CORE_FOCUS = [
  {
    icon: Cpu,
    tone: "text-brand",
    title: "Applied AI",
    description:
      "Integrating Gemini API workflows cleanly inside full-stack web products.",
  },
  {
    icon: Layers,
    tone: "text-clay",
    title: "Backend & Scale",
    description:
      "Designing APIs, relational and document schemas, Redis caches, and background queues.",
  },
  {
    icon: Code2,
    tone: "text-brand",
    title: "Continuous Learning",
    description:
      "Strengthening DSA fundamentals, system design, and production engineering practices.",
  },
];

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
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-edge pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand block">
              02 · About &amp; Journey
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.1]">
              Building Reliable Systems End to End.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              I&apos;m a full-stack developer from Delhi, India, focused on where
              thoughtful React interfaces meet dependable backend APIs, AI
              integrations, and scalable data flows.
            </p>
          </div>
        </Reveal>

        {/* Interactive Journey Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Timeline Selector Rail */}
          <RevealGroup
            className="lg:col-span-5 space-y-3"
            delay={0.05}
            amount={0.1}
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block mb-2">
              Journey Timeline · Select Phase
            </span>
            {ABOUT_TIMELINE.map((step) => {
              const isSelected = step.id === activeId;
              return (
                <RevealItem key={step.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(step.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                      isSelected
                        ? "bg-brand text-surface border-brand shadow-sm -translate-y-0.5"
                        : "bg-surface text-ink border-edge hover:border-brand hover:-translate-y-0.5"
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
                </RevealItem>
              );
            })}
          </RevealGroup>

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
            <RevealGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CORE_FOCUS.map((item) => {
                const Icon = item.icon;
                return (
                  <RevealItem key={item.title}>
                    <div className="h-full p-4 rounded-lg border border-edge bg-surface space-y-1.5 transition-all duration-200 hover:border-brand/70 hover:-translate-y-0.5 hover:shadow-sm">
                      <Icon className={`w-4 h-4 ${item.tone}`} />
                      <h4 className="text-xs font-bold text-ink">
                        {item.title}
                      </h4>
                      <p className="text-xs text-ink-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </div>

        {/* Education & Training Strip */}
        <Reveal className="pt-8 border-t border-edge space-y-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Education &amp; Training
            </span>
          </div>
          <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PERSONAL_INFO.education.map((edu) => (
              <RevealItem key={edu.degree} className="h-full">
                <div className="h-full p-4 rounded-lg border border-edge bg-surface space-y-2 shadow-xs transition-all duration-200 hover:border-brand/70 hover:-translate-y-0.5 hover:shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-ink">{edu.degree}</h4>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-edge bg-canvas text-brand font-medium shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-ink-muted">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-ink-muted leading-relaxed flex items-start gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-clay shrink-0 mt-0.5" />
                    <span>{edu.details}</span>
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>
      </div>
    </section>
  );
};
