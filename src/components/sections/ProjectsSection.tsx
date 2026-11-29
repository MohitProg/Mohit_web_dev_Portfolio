'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  FileText,
  Wifi,
  Video,
  Sparkles,
  Share2,
} from 'lucide-react';
import { FEATURED_PROJECTS, ProjectCaseFile } from '@/data/portfolioData';
import { ProjectDetailsDrawer } from './ProjectDetailsDrawer';

type FilterType = 'all' | 'full-stack' | 'backend' | 'frontend';

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseFile | null>(null);

  const filteredProjects = FEATURED_PROJECTS.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.filterCategory === activeFilter;
  });

  return (
    <section
      id="work"
      aria-label="Selected Engineering Work"
      className="py-20 sm:py-24 border-b border-[#D2CCBE] bg-[#E2DED2]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#355C45]">
              // SELECTED WORK &amp; KEY PROJECTS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-[#252A25]">
            Engineered for production, built for real users.
          </h2>
          <p className="text-sm sm:text-base text-[#62665E] leading-relaxed font-sans">
            Full-stack web applications, real-time bi-directional systems, and enterprise media pipelines
            demonstrating end-to-end architecture, database scalability, and verified production deployments.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: 'All Projects (4)' },
              { id: 'full-stack', label: 'Full-Stack / Web Dev' },
              { id: 'backend', label: 'Backend & Systems' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id as FilterType)}
              className={`px-3.5 py-1.5 rounded text-xs font-mono transition-colors duration-150 ${
                activeFilter === tab.id
                  ? 'bg-[#355C45] text-[#F0EDE5] font-medium shadow-xs'
                  : 'bg-[#F0EDE5] text-[#62665E] border border-[#D2CCBE] hover:text-[#252A25] hover:border-[#355C45]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid: Bento / Asymmetric Layout */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-lg border border-[#D2CCBE] bg-[#F0EDE5] p-6 hover:border-[#355C45]/60 transition-all duration-200 group shadow-xs"
            >
              <div className="space-y-4">
                {/* Top Card Bar: Number + Category */}
                <div className="flex items-center justify-between border-b border-[#D2CCBE] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#355C45] px-2 py-0.5 rounded border border-[#D2CCBE] bg-[#EAE7DE]">
                      {project.projectNumber}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#62665E]">
                      {project.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#355C45] hover:underline"
                  >
                    <span>Architecture Deep-Dive</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>

                {/* Project Title & Tagline */}
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold font-sans text-[#252A25] group-hover:text-[#355C45] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-[#62665E] leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {/* Real Live Screenshot Preview or Architectural Mockup */}
                {project.imagePath ? (
                  <div className="w-full rounded-md border border-[#D2CCBE] bg-[#EAE7DE] overflow-hidden group/img">
                    {/* Browser-style Bar with Real Live Link */}
                    <div className="flex items-center justify-between px-3 py-2 border-b border-[#D2CCBE] bg-[#E2DED2]/90 text-[10px] font-mono text-[#62665E]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#A65F43]/60" />
                        <span className="w-2 h-2 rounded-full bg-[#D5C6A5]" />
                        <span className="w-2 h-2 rounded-full bg-[#355C45]/70" />
                        <span className="ml-1 text-[9.5px] text-[#62665E] truncate max-w-[170px] sm:max-w-[220px]">
                          {project.liveUrl
                            ? project.liveUrl.replace('https://', '').replace(/\/$/, '')
                            : project.title}
                        </span>
                      </div>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[10px] text-[#355C45] font-semibold hover:underline"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>

                    {/* Screenshot Container */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181A18]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.imagePath}
                        alt={`${project.title} live interface preview`}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full rounded-md border border-[#D2CCBE] bg-[#EAE7DE] p-4 text-xs font-mono overflow-hidden">
                    {/* Enterprise Streaming & Recording Pipeline Mockup */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between border-b border-[#D2CCBE]/70 pb-2 text-[10px] text-[#62665E]">
                        <div className="flex items-center gap-1.5">
                          <Video className="w-3 h-3 text-[#A65F43]" />
                          <span>Optimize Innovation · Live Display Stream</span>
                        </div>
                        <span className="text-[#355C45] text-[10px] font-bold">Multi-Screen Active</span>
                      </div>
                      <div className="p-2 rounded bg-[#F0EDE5] border border-[#D2CCBE]/60 space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-[#62665E]">Stream Status:</span>
                          <span className="text-[#355C45]">Low-Latency · 60fps</span>
                        </div>
                        <div className="text-[10px] text-[#252A25] truncate font-mono">
                          Multi-Screen Video Recording pipeline encoding to secure storage
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#62665E] font-sans leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded border border-[#D2CCBE] bg-[#EAE7DE] font-mono text-[11px] text-[#252A25]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="pt-6 mt-6 border-t border-[#D2CCBE] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-[#D2CCBE] bg-[#EAE7DE] hover:bg-[#355C45] hover:text-[#F0EDE5] hover:border-[#355C45] text-xs font-mono font-medium text-[#252A25] transition-colors"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Case Study</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded border border-[#D2CCBE] bg-[#EAE7DE] hover:border-[#252A25] text-[#252A25] transition-colors"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#355C45] bg-[#355C45] text-[#F0EDE5] hover:bg-[#2A4B37] text-xs font-mono font-medium transition-colors shadow-xs"
                      aria-label={`Open ${project.title} live preview`}
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study In-Depth Slide-Over Drawer */}
      <ProjectDetailsDrawer
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
