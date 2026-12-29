"use client";

import React from "react";
import { Briefcase, Building2, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCE_RECORDS } from "@/data/portfolioData";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      aria-label="Work Experience"
      className="min-h-full bg-canvas text-ink py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-edge pb-8">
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
              Hands-on experience building Node.js and Prisma RESTful APIs,
              optimizing relational queries, shipping responsive React interfaces,
              and supporting real-time WebSocket and Janus streaming.
            </p>
          </div>
        </Reveal>

        {/* Vertical Timeline */}
        <RevealGroup
          className="relative space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-edge"
          amount={0.05}
        >
          {EXPERIENCE_RECORDS.map((exp) => (
            <RevealItem key={exp.id} x={14} y={0}>
              <article className="relative pl-8 sm:pl-11 group">
                {/* Timeline Dot */}
                <span
                  className={`absolute left-1.5 sm:left-2.5 top-6 w-3 h-3 rounded-full border-2 transition-all duration-200 ${
                    exp.current
                      ? "bg-brand border-brand ring-4 ring-brand/15"
                      : "bg-canvas border-edge-strong group-hover:bg-brand group-hover:border-brand"
                  }`}
                />

                <div
                  className={`rounded-xl border transition-all duration-200 p-5 sm:p-7 space-y-4 shadow-xs hover:shadow-md hover:-translate-y-0.5 ${
                    exp.current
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
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full border border-brand/30 bg-brand-soft font-mono text-[10px] uppercase tracking-wider text-brand font-semibold">
                            Current
                          </span>
                        )}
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
                  <ul className="pt-3 border-t border-edge space-y-2">
                    {exp.responsibilities.map((item, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-ink leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Used */}
                  <div className="pt-3 border-t border-edge flex flex-wrap gap-1.5">
                    {exp.techUsed.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded border border-edge bg-canvas font-mono text-[11px] text-ink-muted transition-colors hover:border-brand hover:text-brand"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};
