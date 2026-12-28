"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Building2, CheckCircle2, MapPin, ShieldAlert } from "lucide-react";
import { EXPERIENCE_RECORDS } from "@/data/portfolioData";

export const ExperienceSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(EXPERIENCE_RECORDS[0].id);

  return (
    <section
      id="experience"
      aria-label="Work Experience"
      className="min-h-full bg-canvas text-ink py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-edge pb-8">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand block">
              03 · Experience
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Production Web Engineering.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Full-stack experience building Node.js &amp; Prisma RESTful APIs, optimizing relational
              queries, maintaining clean React UIs, and supporting WebSocket &amp; Janus streaming.
            </p>
          </div>
        </div>

        {/* Confidentiality Note */}
        <div className="p-3.5 rounded-md border border-edge bg-surface flex items-start gap-2.5 text-xs font-mono text-ink-muted">
          <ShieldAlert className="w-4 h-4 text-clay shrink-0 mt-0.5" />
          <span>
            Summaries below describe high-level engineering responsibilities and technologies only,
            with no proprietary code, screenshots, or internal company data exposed.
          </span>
        </div>

        {/* Animated Vertical Timeline */}
        <div className="relative space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-edge">
          {EXPERIENCE_RECORDS.map((exp, idx) => {
            const isExpanded = selectedId === exp.id;
            return (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="relative pl-8 sm:pl-11"
              >
                {/* Timeline Dot */}
                <span
                  className={`absolute left-1.5 sm:left-2.5 top-6 w-3 h-3 rounded-full border-2 ${
                    isExpanded
                      ? "bg-brand border-brand ring-4 ring-brand/15"
                      : "bg-canvas border-edge-strong"
                  }`}
                />

                <div
                  onClick={() => setSelectedId(exp.id)}
                  className={`rounded-xl border transition-colors cursor-pointer p-5 sm:p-7 space-y-4 shadow-xs ${
                    isExpanded
                      ? "border-brand bg-surface"
                      : "border-edge bg-surface/80 hover:border-brand/60"
                  }`}
                >
                  {/* Top Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-ink">
                          {exp.role}
                        </h3>
                        <span className="px-2 py-0.5 rounded border border-edge bg-canvas font-mono text-[10px] uppercase tracking-wider text-clay font-semibold">
                          {exp.durationNote}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-brand font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>{exp.company}</span>
                        </span>
                        <span className="text-edge-strong">·</span>
                        <span className="inline-flex items-center gap-1 text-ink-muted font-normal">
                          <MapPin className="w-3.5 h-3.5 text-clay" />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    <div className="font-mono text-xs text-ink px-3 py-1.5 rounded border border-edge bg-canvas shrink-0 self-start">
                      {exp.period}
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Highlight Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-brand/25 bg-brand-soft font-mono text-[11px] text-brand"
                      >
                        <Briefcase className="w-3 h-3" />
                        <span>{hl}</span>
                      </span>
                    ))}
                  </div>

                  {/* Responsibilities */}
                  <div className="pt-3 border-t border-edge space-y-2">
                    {exp.responsibilities.map((item, rIdx) => (
                      <div
                        key={rIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-ink leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Used */}
                  <div className="pt-3 border-t border-edge flex flex-wrap gap-1.5">
                    {exp.techUsed.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded border border-edge bg-canvas font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
