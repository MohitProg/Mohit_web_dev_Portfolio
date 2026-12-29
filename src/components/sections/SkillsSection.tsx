"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { SKILL_DOMAINS, SkillNode } from "@/data/portfolioData";
import { Reveal } from "@/components/ui/Reveal";

interface SkillsSectionProps {
  onNavigate: (path: string) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeDomainId, setActiveDomainId] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(
    SKILL_DOMAINS[0].skills[4]
  );

  const visibleDomains =
    activeDomainId === "all"
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((d) => d.id === activeDomainId);

  const totalSkills = SKILL_DOMAINS.reduce(
    (acc, domain) => acc + domain.skills.length,
    0
  );

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="min-h-full bg-canvas-alt text-ink py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-edge pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand block">
              04 · Skills &amp; Tooling
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Technical Capability Map.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Filter by engineering layer or select any technology to see how I
              apply it across real projects and production work.
            </p>
          </div>
        </Reveal>

        {/* Filter Bar */}
        <Reveal
          className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap no-scrollbar"
          delay={0.05}
        >
          <button
            type="button"
            onClick={() => setActiveDomainId("all")}
            aria-pressed={activeDomainId === "all"}
            className={`px-3.5 py-2 rounded-md font-mono text-xs transition-all duration-200 shrink-0 ${
              activeDomainId === "all"
                ? "bg-brand text-surface font-semibold shadow-xs"
                : "bg-surface border border-edge text-ink-muted hover:border-brand hover:text-ink"
            }`}
          >
            All Domains ({totalSkills})
          </button>
          {SKILL_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              onClick={() => {
                setActiveDomainId(domain.id);
                setSelectedSkill(domain.skills[0]);
              }}
              aria-pressed={activeDomainId === domain.id}
              className={`px-3.5 py-2 rounded-md font-mono text-xs transition-all duration-200 shrink-0 ${
                activeDomainId === domain.id
                  ? "bg-brand text-surface font-semibold shadow-xs"
                  : "bg-surface border border-edge text-ink-muted hover:border-brand hover:text-ink"
              }`}
            >
              {domain.title}
            </button>
          ))}
        </Reveal>

        {/* Interactive Split Layout: Skill Grid + Live Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Domains & Clickable Technologies */}
          <div className="lg:col-span-7 space-y-5">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleDomains.map((domain, idx) => (
                <motion.div
                  key={domain.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.22 }}
                  className="p-5 sm:p-6 rounded-xl border border-edge bg-surface space-y-4 shadow-xs transition-colors hover:border-brand/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge pb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-brand">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <h3 className="text-base font-bold text-ink">
                        {domain.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {domain.skills.length} items
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {domain.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {domain.skills.map((skill) => {
                      const isActive = selectedSkill.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setSelectedSkill(skill)}
                          aria-pressed={isActive}
                          className={`px-3 py-1.5 rounded-md font-mono text-xs transition-all duration-200 border hover:-translate-y-0.5 ${
                            isActive
                              ? "bg-brand text-surface border-brand font-semibold shadow-xs"
                              : "bg-canvas text-ink border-edge hover:border-brand"
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right: Deep Botanical Inspector Panel */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-6" delay={0.08}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-xl border border-slatepanel-border bg-slatepanel text-surface space-y-5 shadow-md"
              >
                <div className="flex items-center justify-between border-b border-slatepanel-border pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-sandgold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Skill Inspector</span>
                  </span>
                  <span className="font-mono text-[11px] text-edge/80">
                    Practical Usage
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-surface">
                    {selectedSkill.name}
                  </h3>
                  <p className="text-sm text-edge leading-relaxed">
                    {selectedSkill.context}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-sandgold/85 block">
                    Applied In
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.usedIn.map((place) => (
                      <span
                        key={place}
                        className="px-2.5 py-1 rounded border border-slatepanel-border bg-slatepanel-card font-mono text-xs text-sandgold"
                      >
                        {place}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slatepanel-border flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate("/projects")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-sandgold hover:bg-surface text-slatepanel-deep font-mono text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>See Projects</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("/engineering")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-slatepanel-border bg-slatepanel-card hover:border-sandgold text-surface font-mono text-xs transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Architecture Diagrams</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
