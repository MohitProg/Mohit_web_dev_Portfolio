'use client';

import React, { useState } from 'react';
import {
  FolderKanban,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { PROJECT_CASE_FILES } from '@/data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Full Stack' | 'Real-Time / AI' | 'Next.js'>('All');

  const filteredProjects = PROJECT_CASE_FILES.filter((p) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Full Stack') return p.category === 'Full Stack';
    if (activeFilter === 'Real-Time / AI') return p.category === 'Real-Time / AI';
    if (activeFilter === 'Next.js')
      return p.techStack.some((t) => t.toLowerCase().includes('next'));
    return true;
  });

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
            <FolderKanban className="w-3.5 h-3.5" />
            <span>// 03. FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Engineering Projects
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl font-mono">
            Production-deployed web applications, real-time distributed platforms, and full-stack SaaS tools.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 self-center sm:self-auto p-1 rounded-xl bg-slate-100/60 dark:bg-white/[0.04] border border-slate-200/60 dark:border-white/[0.08]">
          {(['All', 'Full Stack', 'Real-Time / AI', 'Next.js'] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === filter
                  ? 'gradient-electric text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col rounded-3xl glass-card overflow-hidden group hover:shadow-xl transition-all duration-300"
          >
            {/* Image Thumbnail with Overlay */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.imagePath}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

              {/* Status Badge */}
              <div className="absolute top-3 right-3">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-950/70 backdrop-blur-md text-cyan-400 border border-cyan-500/30">
                  {project.status}
                </span>
              </div>

              {/* Tagline */}
              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-[11px] font-mono font-semibold text-cyan-200/90 line-clamp-1">
                  {project.fileRefNumber}
                </span>
              </div>
            </div>

            {/* Card Content Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors m-0">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 m-0">
                  {project.solution || project.problem}
                </p>
              </div>

              {/* Architecture Highlights */}
              {project.architectureHighlights && (
                <div className="space-y-1 pt-1 border-t border-slate-200/60 dark:border-white/10">
                  {project.architectureHighlights.slice(0, 2).map((h, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <CheckCircle2 className="w-3 h-3 text-cyan-500 shrink-0" />
                      <span className="line-clamp-1">{h}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-3 border-t border-slate-200/60 dark:border-white/10">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold text-white gradient-electric hover:opacity-95 shadow-xs transition-opacity"
                  >
                    <span>Live Preview</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 transition-colors"
                    aria-label={`GitHub code for ${project.title}`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
